"use client";

import { useCallback, useRef, useState } from "react";
import ImageDropzone from "@/components/tools/shared/ImageDropzone";
import ToolPanel from "@/components/ui/ToolPanel";

type TargetPreset = "1mb" | "500kb" | "200kb";

const TARGETS: Record<TargetPreset, { label: string; bytes: number }> = {
  "1mb": { label: "1 MB", bytes: 1024 * 1024 },
  "500kb": { label: "500 KB", bytes: 500 * 1024 },
  "200kb": { label: "200 KB", bytes: 200 * 1024 },
};

function isHeicFile(file: File): boolean {
  const name = file.name.toLowerCase();
  return (
    file.type === "image/heic" ||
    file.type === "image/heif" ||
    name.endsWith(".heic") ||
    name.endsWith(".heif")
  );
}

function formatBytes(n: number): string {
  if (n >= 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(2)} MB`;
  return `${(n / 1024).toFixed(1)} KB`;
}

async function loadImage(url: string): Promise<HTMLImageElement> {
  const img = new Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = url;
  });
  return img;
}

function canvasToJpeg(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) reject(new Error("JPEG encode failed"));
        else resolve(blob);
      },
      "image/jpeg",
      quality,
    );
  });
}

function drawScaled(
  img: HTMLImageElement,
  width: number,
  height: number,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);
  return canvas;
}

async function highestQualityUnder(
  canvas: HTMLCanvasElement,
  targetBytes: number,
): Promise<{ blob: Blob; quality: number } | null> {
  const minQ = 0.4;
  const maxQ = 0.92;
  const minBlob = await canvasToJpeg(canvas, minQ);
  if (minBlob.size > targetBytes) return null;

  const maxBlob = await canvasToJpeg(canvas, maxQ);
  if (maxBlob.size <= targetBytes) {
    return { blob: maxBlob, quality: maxQ };
  }

  let lo = minQ;
  let hi = maxQ;
  let best = { blob: minBlob, quality: minQ };

  for (let i = 0; i < 8; i++) {
    const q = (lo + hi) / 2;
    const blob = await canvasToJpeg(canvas, q);
    if (blob.size <= targetBytes) {
      best = { blob, quality: q };
      lo = q;
    } else {
      hi = q;
    }
  }

  return best;
}

async function compressHeicToTarget(
  img: HTMLImageElement,
  targetBytes: number,
): Promise<{
  blob: Blob;
  quality: number;
  width: number;
  height: number;
  scaled: boolean;
}> {
  let width = img.naturalWidth;
  let height = img.naturalHeight;
  const startW = width;
  const startH = height;

  for (let attempt = 0; attempt < 14; attempt++) {
    const canvas = drawScaled(img, width, height);
    const fit = await highestQualityUnder(canvas, targetBytes);
    if (fit) {
      return {
        blob: fit.blob,
        quality: fit.quality,
        width,
        height,
        scaled: width !== startW || height !== startH,
      };
    }

    const probe = await canvasToJpeg(canvas, 0.4);
    const ratio = Math.min(0.88, Math.sqrt(targetBytes / probe.size) * 0.96);
    const nextW = Math.max(160, Math.round(width * ratio));
    const nextH = Math.max(160, Math.round(height * ratio));
    if (nextW === width && nextH === height) break;
    width = nextW;
    height = nextH;
  }

  const canvas = drawScaled(img, width, height);
  const blob = await canvasToJpeg(canvas, 0.4);
  if (blob.size > targetBytes) {
    throw new Error(
      `Could not reach ${formatBytes(targetBytes)}. Smallest JPEG was ${formatBytes(blob.size)}. Try a looser preset.`,
    );
  }
  return {
    blob,
    quality: 0.4,
    width,
    height,
    scaled: width !== startW || height !== startH,
  };
}

export default function HeicToJpgUnder1Mb() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [target, setTarget] = useState<TargetPreset>("1mb");
  const [originalSize, setOriginalSize] = useState<number | null>(null);
  const [outputSize, setOutputSize] = useState<number | null>(null);
  const [outputMeta, setOutputMeta] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const previewRef = useRef<string | null>(null);
  const decodeRef = useRef<string | null>(null);
  const outputRef = useRef<string | null>(null);
  const decodedImageRef = useRef<HTMLImageElement | null>(null);

  const revoke = (ref: { current: string | null }) => {
    if (ref.current) {
      URL.revokeObjectURL(ref.current);
      ref.current = null;
    }
  };

  const handleFileSelect = useCallback(async (file: File | null) => {
    revoke(previewRef);
    revoke(decodeRef);
    revoke(outputRef);
    decodedImageRef.current = null;
    setError(null);
    setOutputSize(null);
    setOutputMeta(null);
    setOutputUrl(null);

    if (!file) {
      setSourceFile(null);
      setPreviewUrl(null);
      setOriginalSize(null);
      return;
    }

    if (!isHeicFile(file)) {
      setError("Please choose a HEIC or HEIF photo from an iPhone or similar camera.");
      setSourceFile(null);
      setPreviewUrl(null);
      setOriginalSize(null);
      return;
    }

    setIsProcessing(true);
    try {
      const heic2any = (await import("heic2any")).default;
      const converted = await heic2any({ blob: file, toType: "image/png" });
      const blob = Array.isArray(converted) ? converted[0] : converted;
      const url = URL.createObjectURL(blob as Blob);
      decodeRef.current = url;
      const img = await loadImage(url);
      decodedImageRef.current = img;
      previewRef.current = url;
      setSourceFile(file);
      setPreviewUrl(url);
      setOriginalSize(file.size);
    } catch {
      setError(
        "Could not decode this HEIC file. Try another photo, or export JPEG from the phone first.",
      );
      setSourceFile(null);
      setPreviewUrl(null);
      setOriginalSize(null);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const convert = useCallback(async () => {
    const img = decodedImageRef.current;
    if (!sourceFile || !img) return;
    setIsProcessing(true);
    setError(null);
    revoke(outputRef);

    try {
      const result = await compressHeicToTarget(img, TARGETS[target].bytes);
      const url = URL.createObjectURL(result.blob);
      outputRef.current = url;
      setOutputUrl(url);
      setOutputSize(result.blob.size);
      setOutputMeta(
        `${result.width}×${result.height}px · JPEG quality ${Math.round(result.quality * 100)}%${
          result.scaled ? " · scaled down to hit the size cap" : ""
        }`,
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Conversion failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  }, [sourceFile, target]);

  function download() {
    if (!outputUrl || !sourceFile) return;
    const baseName = sourceFile.name.replace(/\.[^.]+$/, "");
    const a = document.createElement("a");
    a.href = outputUrl;
    a.download = `${baseName}-under-${TARGETS[target].label.replace(" ", "")}.jpg`;
    a.click();
  }

  const clearInputs = useCallback(() => {
    void handleFileSelect(null);
    setTarget("1mb");
  }, [handleFileSelect]);

  const underTarget =
    outputSize !== null && outputSize <= TARGETS[target].bytes;

  return (
    <div className="space-y-6">
      <ToolPanel title="HEIC photo" onClear={clearInputs}>
        <ImageDropzone
          previewUrl={previewUrl}
          fileName={sourceFile?.name ?? null}
          onFileSelect={(file) => {
            void handleFileSelect(file);
          }}
          accept=".heic,.heif,image/heic,image/heif"
          hint="HEIC or HEIF from iPhone — stays on this device"
        />
      </ToolPanel>

      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </p>
      )}

      <ToolPanel title="Target JPEG size">
        <div className="mb-4 flex flex-wrap gap-2">
          {(Object.keys(TARGETS) as TargetPreset[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTarget(key)}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                target === key
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              Under {TARGETS[key].label}
            </button>
          ))}
        </div>
        <p className="mb-4 text-xs text-zinc-500">
          Caps use binary units (1 MB = 1,048,576 bytes). The converter first
          searches JPEG quality, then scales pixels if quality alone cannot
          hit the cap.
        </p>
        {originalSize !== null && (
          <p className="mb-4 text-sm text-zinc-500">
            Original HEIC: {formatBytes(originalSize)}
            {outputSize !== null &&
              ` → JPG: ${formatBytes(outputSize)}${underTarget ? ` (under ${TARGETS[target].label})` : ""}`}
          </p>
        )}
        {outputMeta && (
          <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
            {outputMeta}
          </p>
        )}
        {outputUrl && (
          <img
            src={outputUrl}
            alt="JPEG output preview"
            className="mb-4 max-h-56 rounded-lg object-contain"
          />
        )}
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              void convert();
            }}
            disabled={!sourceFile || isProcessing}
            className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {isProcessing ? "Working…" : `Convert to JPG under ${TARGETS[target].label}`}
          </button>
          <button
            type="button"
            onClick={download}
            disabled={!outputUrl}
            className="w-full rounded-lg border border-indigo-200 bg-white px-4 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-50 disabled:opacity-50 dark:border-indigo-800 dark:bg-zinc-900 dark:text-indigo-300"
          >
            Download JPG
          </button>
        </div>
      </ToolPanel>
      <p className="text-center text-xs text-zinc-500">
        Processed locally — your photos never leave your device.
      </p>
    </div>
  );
}

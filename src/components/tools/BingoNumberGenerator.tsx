"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import ToolPanel from "@/components/ui/ToolPanel";

type BingoMode = "75" | "90";

type BingoLetter = "B" | "I" | "N" | "G" | "O";

interface CalledBall {
  number: number;
  letter: BingoLetter | null;
  label: string;
}

const AUTO_INTERVALS = [
  { label: "3s", ms: 3000 },
  { label: "5s", ms: 5000 },
  { label: "8s", ms: 8000 },
  { label: "10s", ms: 10000 },
] as const;

const LETTER_STYLES: Record<
  BingoLetter,
  { ball: string; chip: string; board: string; boardLatest: string }
> = {
  B: {
    ball: "from-blue-500 to-blue-700 text-white shadow-blue-500/40",
    chip: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200",
    board: "bg-blue-600 text-white",
    boardLatest: "bg-blue-600 text-white ring-4 ring-blue-300 dark:ring-blue-400",
  },
  I: {
    ball: "from-rose-500 to-red-700 text-white shadow-rose-500/40",
    chip: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200",
    board: "bg-rose-600 text-white",
    boardLatest: "bg-rose-600 text-white ring-4 ring-rose-300 dark:ring-rose-400",
  },
  N: {
    ball: "from-violet-500 to-purple-700 text-white shadow-violet-500/40",
    chip: "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200",
    board: "bg-violet-600 text-white",
    boardLatest: "bg-violet-600 text-white ring-4 ring-violet-300 dark:ring-violet-400",
  },
  G: {
    ball: "from-emerald-500 to-green-700 text-white shadow-emerald-500/40",
    chip: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
    board: "bg-emerald-600 text-white",
    boardLatest: "bg-emerald-600 text-white ring-4 ring-emerald-300 dark:ring-emerald-400",
  },
  O: {
    ball: "from-amber-400 to-orange-600 text-white shadow-amber-500/40",
    chip: "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
    board: "bg-amber-500 text-white",
    boardLatest: "bg-amber-500 text-white ring-4 ring-amber-300 dark:ring-amber-400",
  },
};

const UK_STYLES = {
  ball: "from-indigo-500 to-indigo-800 text-white shadow-indigo-500/40",
  chip: "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200",
  board: "bg-indigo-600 text-white",
  boardLatest: "bg-indigo-600 text-white ring-4 ring-indigo-300 dark:ring-indigo-400",
};

function letterFor75(n: number): BingoLetter {
  if (n <= 15) return "B";
  if (n <= 30) return "I";
  if (n <= 45) return "N";
  if (n <= 60) return "G";
  return "O";
}

function formatBall(mode: BingoMode, n: number): CalledBall {
  if (mode === "75") {
    const letter = letterFor75(n);
    return { number: n, letter, label: `${letter}-${n}` };
  }
  return { number: n, letter: null, label: String(n) };
}

function pickRandomIndex(length: number): number {
  const bytes = new Uint32Array(1);
  crypto.getRandomValues(bytes);
  return bytes[0] % length;
}

function buildPool(mode: BingoMode): number[] {
  const max = mode === "75" ? 75 : 90;
  return Array.from({ length: max }, (_, i) => i + 1);
}

function announceBall(ball: CalledBall) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const text =
    ball.letter !== null
      ? `${ball.letter}, ${ball.number}`
      : `Number ${ball.number}`;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

function subscribeNoop() {
  return () => {};
}

function getSpeechSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export default function BingoNumberGenerator() {
  const [mode, setMode] = useState<BingoMode>("75");
  const [called, setCalled] = useState<CalledBall[]>([]);
  const [remaining, setRemaining] = useState<number[]>(() => buildPool("75"));
  const [autoCalling, setAutoCalling] = useState(false);
  const [intervalMs, setIntervalMs] = useState(5000);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const speechSupported = useSyncExternalStore(
    subscribeNoop,
    getSpeechSupported,
    () => false,
  );

  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const remainingRef = useRef(remaining);
  const voiceRef = useRef(voiceEnabled);
  const modeRef = useRef(mode);

  useEffect(() => {
    remainingRef.current = remaining;
  }, [remaining]);

  useEffect(() => {
    voiceRef.current = voiceEnabled;
  }, [voiceEnabled]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  const clearAuto = useCallback(() => {
    if (autoRef.current) {
      clearInterval(autoRef.current);
      autoRef.current = null;
    }
  }, []);

  const drawOne = useCallback((): CalledBall | null => {
    const pool = remainingRef.current;
    if (pool.length === 0) return null;

    const index = pickRandomIndex(pool.length);
    const number = pool[index];
    const nextRemaining = [...pool.slice(0, index), ...pool.slice(index + 1)];
    const ball = formatBall(modeRef.current, number);

    remainingRef.current = nextRemaining;
    setRemaining(nextRemaining);
    setCalled((prev) => [ball, ...prev]);
    setConfirmReset(false);

    if (voiceRef.current) {
      announceBall(ball);
    }

    if (nextRemaining.length === 0) {
      setAutoCalling(false);
      clearAuto();
    }

    return ball;
  }, [clearAuto]);

  useEffect(() => {
    clearAuto();
    if (!autoCalling) return;

    if (remainingRef.current.length === 0) {
      setAutoCalling(false);
      return;
    }

    // Draw immediately, then continue on the chosen interval.
    const first = drawOne();
    if (!first || remainingRef.current.length === 0) {
      setAutoCalling(false);
      return;
    }

    autoRef.current = setInterval(() => {
      const ball = drawOne();
      if (!ball) {
        setAutoCalling(false);
        clearAuto();
      }
    }, intervalMs);

    return clearAuto;
  }, [autoCalling, intervalMs, drawOne, clearAuto]);

  useEffect(() => {
    return () => {
      clearAuto();
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [clearAuto]);

  const resetGame = useCallback(
    (nextMode: BingoMode = mode) => {
      clearAuto();
      setAutoCalling(false);
      setCalled([]);
      const pool = buildPool(nextMode);
      remainingRef.current = pool;
      setRemaining(pool);
      setConfirmReset(false);
      setCopied(false);
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    },
    [clearAuto, mode],
  );

  const requestReset = () => {
    if (called.length === 0) {
      resetGame();
      return;
    }
    setConfirmReset(true);
  };

  const changeMode = (next: BingoMode) => {
    if (next === mode) return;
    if (called.length > 0) {
      const ok = window.confirm(
        "Switching bingo mode starts a new game and clears called numbers. Continue?",
      );
      if (!ok) return;
    }
    setMode(next);
    resetGame(next);
  };

  const copyCalled = async () => {
    if (called.length === 0) return;
    const text = [...called]
      .reverse()
      .map((ball) => ball.label)
      .join(", ");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const current = called[0] ?? null;
  const total = mode === "75" ? 75 : 90;
  const drawnCount = called.length;
  const remainingCount = remaining.length;
  const allDrawn = remainingCount === 0;

  const boardRows = useMemo(() => {
    if (mode === "75") {
      const letters: BingoLetter[] = ["B", "I", "N", "G", "O"];
      return letters.map((letter, row) => ({
        letter,
        numbers: Array.from({ length: 15 }, (_, i) => row * 15 + i + 1),
      }));
    }
    return [
      {
        letter: null as BingoLetter | null,
        numbers: Array.from({ length: 90 }, (_, i) => i + 1),
      },
    ];
  }, [mode]);

  const calledSet = useMemo(
    () => new Set(called.map((ball) => ball.number)),
    [called],
  );

  const currentStyles =
    current?.letter != null ? LETTER_STYLES[current.letter] : UK_STYLES;

  return (
    <div className="space-y-6">
      <ToolPanel title="Game settings">
        <div className="mb-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => changeMode("75")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              mode === "75"
                ? "bg-indigo-600 text-white"
                : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            }`}
          >
            75-ball (US)
          </button>
          <button
            type="button"
            onClick={() => changeMode("90")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              mode === "90"
                ? "bg-indigo-600 text-white"
                : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            }`}
          >
            90-ball (UK)
          </button>
        </div>

        <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">
          {mode === "75"
            ? "Classic US bingo: B 1–15, I 16–30, N 31–45, G 46–60, O 61–75."
            : "UK bingo: numbers 1–90 with no letter columns."}
        </p>

        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Auto-call interval
            </label>
            <select
              value={intervalMs}
              onChange={(e) => setIntervalMs(Number(e.target.value))}
              className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-800"
            >
              {AUTO_INTERVALS.map((option) => (
                <option key={option.ms} value={option.ms}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {speechSupported && (
            <div className="flex items-end">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={voiceEnabled}
                  onChange={(e) => setVoiceEnabled(e.target.checked)}
                  className="accent-indigo-600"
                />
                Voice announcement
              </label>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => drawOne()}
            disabled={allDrawn || autoCalling}
            className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {allDrawn ? "All numbers drawn" : "Draw Number"}
          </button>
          <button
            type="button"
            onClick={() => {
              if (allDrawn) return;
              setAutoCalling((prev) => !prev);
            }}
            disabled={allDrawn}
            className={`rounded-lg px-5 py-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
              autoCalling
                ? "bg-amber-500 text-white hover:bg-amber-600"
                : "border border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
            }`}
          >
            {autoCalling ? "Pause Auto-Call" : "Start Auto-Call"}
          </button>
          <button
            type="button"
            onClick={requestReset}
            className="rounded-lg border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            Reset / New Game
          </button>
          <button
            type="button"
            onClick={copyCalled}
            disabled={called.length === 0}
            className="rounded-lg border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-800 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            {copied ? "Copied!" : "Copy Called Numbers"}
          </button>
        </div>

        {confirmReset && (
          <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/40">
            <p className="mb-3 text-sm text-amber-900 dark:text-amber-100">
              {drawnCount} number{drawnCount === 1 ? "" : "s"} already called.
              Start a new game and clear the board?
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => resetGame()}
                className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700"
              >
                Yes, reset game
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-amber-400 px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:text-amber-100 dark:hover:bg-amber-900"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </ToolPanel>

      <div className="rounded-2xl border border-zinc-200 bg-gradient-to-b from-zinc-100/90 to-white p-6 dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-950 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium uppercase tracking-wide text-zinc-500">
            Current call
          </p>
          <p className="text-sm tabular-nums text-zinc-500 dark:text-zinc-400">
            Drawn {drawnCount} / {total} · Remaining {remainingCount}
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 py-4">
          <div
            className={`flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br text-center shadow-2xl transition-transform duration-300 sm:h-52 sm:w-52 ${
              current
                ? `${currentStyles.ball} scale-100`
                : "scale-95 from-zinc-200 to-zinc-300 text-zinc-500 dark:from-zinc-700 dark:to-zinc-800"
            }`}
            aria-live="polite"
            aria-atomic="true"
          >
            {current ? (
              <div>
                {current.letter && (
                  <p className="text-3xl font-bold tracking-widest sm:text-4xl">
                    {current.letter}
                  </p>
                )}
                <p className="text-5xl font-black tabular-nums leading-none sm:text-6xl">
                  {current.number}
                </p>
              </div>
            ) : (
              <p className="px-4 text-lg font-semibold">
                {allDrawn ? "Game complete" : "Ready to call"}
              </p>
            )}
          </div>
          {allDrawn && (
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              All numbers have been drawn. Reset to start a new game.
            </p>
          )}
        </div>
      </div>

      <ToolPanel title="Recent calls">
        {called.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Called numbers will appear here, newest first.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {called.slice(0, 24).map((ball, index) => {
              const styles =
                ball.letter != null ? LETTER_STYLES[ball.letter] : UK_STYLES;
              return (
                <span
                  key={`${ball.label}-${index}`}
                  className={`rounded-full px-3 py-1.5 text-sm font-semibold tabular-nums ${styles.chip} ${
                    index === 0 ? "ring-2 ring-indigo-400 ring-offset-1 dark:ring-offset-zinc-900" : ""
                  }`}
                >
                  {ball.label}
                </span>
              );
            })}
          </div>
        )}
      </ToolPanel>

      <ToolPanel title={mode === "75" ? "Master board (B-I-N-G-O)" : "Master board (1–90)"}>
        {mode === "75" ? (
          <div className="space-y-3 overflow-x-auto">
            {boardRows.map((row) => (
              <div key={row.letter ?? "row"} className="flex min-w-[520px] items-center gap-2">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-sm font-bold text-white ${
                    row.letter ? LETTER_STYLES[row.letter].board : UK_STYLES.board
                  }`}
                >
                  {row.letter}
                </span>
                <div className="grid flex-1 grid-cols-[repeat(15,minmax(0,1fr))] gap-1">
                  {row.numbers.map((n) => {
                    const isCalled = calledSet.has(n);
                    const isLatest = current?.number === n;
                    const letter = letterFor75(n);
                    const styles = LETTER_STYLES[letter];
                    return (
                      <div
                        key={n}
                        className={`flex aspect-square items-center justify-center rounded text-[11px] font-semibold tabular-nums sm:text-xs ${
                          isLatest
                            ? styles.boardLatest
                            : isCalled
                              ? styles.board
                              : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                        }`}
                      >
                        {n}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-9 gap-1 sm:grid-cols-10">
            {boardRows[0].numbers.map((n) => {
              const isCalled = calledSet.has(n);
              const isLatest = current?.number === n;
              return (
                <div
                  key={n}
                  className={`flex aspect-square items-center justify-center rounded text-[11px] font-semibold tabular-nums sm:text-xs ${
                    isLatest
                      ? UK_STYLES.boardLatest
                      : isCalled
                        ? UK_STYLES.board
                        : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
                  }`}
                >
                  {n}
                </div>
              );
            })}
          </div>
        )}
        <p className="mt-3 text-xs text-zinc-400">
          Highlighted cells are called. The latest call has a ring outline.
        </p>
      </ToolPanel>
    </div>
  );
}

import type { ComponentType } from "react";
import AmortizationSchedule from "@/components/tools/AmortizationSchedule";
import AprCalculator from "@/components/tools/AprCalculator";
import Base64Tool from "@/components/tools/Base64Tool";
import BmiCalculator from "@/components/tools/BmiCalculator";
import AgeCalculator from "@/components/tools/AgeCalculator";
import AspectRatioFinder from "@/components/tools/AspectRatioFinder";
import BreakEvenCalculator from "@/components/tools/BreakEvenCalculator";
import BudgetCalculator from "@/components/tools/BudgetCalculator";
import BuyingPowerCalculator from "@/components/tools/BuyingPowerCalculator";
import CaseConverter from "@/components/tools/CaseConverter";
import CodeComparison from "@/components/tools/CodeComparison";
import CoinFlip from "@/components/tools/CoinFlip";
import ColorConverter from "@/components/tools/ColorConverter";
import CompoundInterestCalculator from "@/components/tools/CompoundInterestCalculator";
import Contribution401kCalculator from "@/components/tools/Contribution401kCalculator";
import CreditCardPayoffCalculator from "@/components/tools/CreditCardPayoffCalculator";
import CurrencyConverter from "@/components/tools/CurrencyConverter";
import DaysBetweenDates from "@/components/tools/DaysBetweenDates";
import DebtPayoffCalculator from "@/components/tools/DebtPayoffCalculator";
import BingoNumberGenerator from "@/components/tools/BingoNumberGenerator";
import DiceRoller from "@/components/tools/DiceRoller";
import DiscountMarkupCalculator from "@/components/tools/DiscountMarkupCalculator";
import DownPaymentCalculator from "@/components/tools/DownPaymentCalculator";
import EmergencyFundCalculator from "@/components/tools/EmergencyFundCalculator";
import ExifViewer from "@/components/tools/ExifViewer";
import FaviconGenerator from "@/components/tools/FaviconGenerator";
import FormatConverter from "@/components/tools/FormatConverter";
import FractionDecimalConverter from "@/components/tools/FractionDecimalConverter";
import HashGenerator from "@/components/tools/HashGenerator";
import BackgroundRemover from "@/components/tools/BackgroundRemover";
import ImageCompressor from "@/components/tools/ImageCompressor";
import ImageCropper from "@/components/tools/ImageCropper";
import ImageResizer from "@/components/tools/ImageResizer";
import IncomeTaxEstimator from "@/components/tools/IncomeTaxEstimator";
import InflationCalculator from "@/components/tools/InflationCalculator";
import JsonFormatter from "@/components/tools/JsonFormatter";
import JsonGenerator from "@/components/tools/JsonGenerator";
import ListShuffler from "@/components/tools/ListShuffler";
import TeamSplitter from "@/components/tools/TeamSplitter";
import LoanCalculator from "@/components/tools/LoanCalculator";
import LoremIpsum from "@/components/tools/LoremIpsum";
import MarkdownEditor from "@/components/tools/MarkdownEditor";
import MortgageCalculator from "@/components/tools/MortgageCalculator";
import NamePicker from "@/components/tools/NamePicker";
import NetWorthCalculator from "@/components/tools/NetWorthCalculator";
import Notepad from "@/components/tools/Notepad";
import PasswordGenerator from "@/components/tools/PasswordGenerator";
import PdfTools from "@/components/tools/PdfTools";
import PercentageCalculator from "@/components/tools/PercentageCalculator";
import QrCodeGenerator from "@/components/tools/QrCodeGenerator";
import WifiQrCodeGenerator from "@/components/tools/WifiQrCodeGenerator";
import RandomNumberGenerator from "@/components/tools/RandomNumberGenerator";
import RefinanceCalculator from "@/components/tools/RefinanceCalculator";
import RegexTester from "@/components/tools/RegexTester";
import RemoveDuplicates from "@/components/tools/RemoveDuplicates";
import RetirementCalculator from "@/components/tools/RetirementCalculator";
import RoiCalculator from "@/components/tools/RoiCalculator";
import SalaryHourlyConverter from "@/components/tools/SalaryHourlyConverter";
import SalesTaxCalculator from "@/components/tools/SalesTaxCalculator";
import SudokuGame from "@/components/tools/SudokuGame";
import TextDiff from "@/components/tools/TextDiff";
import TimerTool from "@/components/tools/TimerTool";
import TipCalculator from "@/components/tools/TipCalculator";
import TimezoneConverter from "@/components/tools/TimezoneConverter";
import UnitConverter from "@/components/tools/UnitConverter";
import UuidGenerator from "@/components/tools/UuidGenerator";
import WordCounter from "@/components/tools/WordCounter";
import WordleGame from "@/components/tools/WordleGame";
import YesNoPicker from "@/components/tools/YesNoPicker";
import AreaVolumeCalculator from "@/components/tools/AreaVolumeCalculator";
import AudioCutter from "@/components/tools/AudioCutter";
import BmrCalculator from "@/components/tools/BmrCalculator";
import CodeMinifier from "@/components/tools/CodeMinifier";
import ColorPaletteGenerator from "@/components/tools/ColorPaletteGenerator";
import CsvJsonConverter from "@/components/tools/CsvJsonConverter";
import DeviceTestPack from "@/components/tools/DeviceTestPack";
import DueDateCalculator from "@/components/tools/DueDateCalculator";
import EmailSignatureGenerator from "@/components/tools/EmailSignatureGenerator";
import FancyTextGenerator from "@/components/tools/FancyTextGenerator";
import GcfCalculator from "@/components/tools/GcfCalculator";
import GpaCalculator from "@/components/tools/GpaCalculator";
import GradeCalculator from "@/components/tools/GradeCalculator";
import HeightComparison from "@/components/tools/HeightComparison";
import HomeDiyCalculator from "@/components/tools/HomeDiyCalculator";
import ImageToText from "@/components/tools/ImageToText";
import InvoiceGenerator from "@/components/tools/InvoiceGenerator";
import JwtDecoder from "@/components/tools/JwtDecoder";
import LcmCalculator from "@/components/tools/LcmCalculator";
import MacroCalculator from "@/components/tools/MacroCalculator";
import MemeGenerator from "@/components/tools/MemeGenerator";
import MilitaryTimeConverter from "@/components/tools/MilitaryTimeConverter";
import NameGenerator from "@/components/tools/NameGenerator";
import NumberBaseConverter from "@/components/tools/NumberBaseConverter";
import PaycheckCalculator from "@/components/tools/PaycheckCalculator";
import PrimeFactorCalculator from "@/components/tools/PrimeFactorCalculator";
import PrintableCalendar from "@/components/tools/PrintableCalendar";
import RatioProportionCalculator from "@/components/tools/RatioProportionCalculator";
import ScientificCalculator from "@/components/tools/ScientificCalculator";
import SellerFeeCalculator from "@/components/tools/SellerFeeCalculator";
import EtsyDigitalDownloadFeeCalculator from "@/components/tools/EtsyDigitalDownloadFeeCalculator";
import PrintCostCalculator from "@/components/tools/PrintCostCalculator";
import PodProfitCalculator from "@/components/tools/PodProfitCalculator";
import AmazonFbaVsFbmCalculator from "@/components/tools/AmazonFbaVsFbmCalculator";
import HeicToJpgUnder1Mb from "@/components/tools/HeicToJpgUnder1Mb";
import SignatureGenerator from "@/components/tools/SignatureGenerator";
import SlopeCalculator from "@/components/tools/SlopeCalculator";
import TdeeCalculator from "@/components/tools/TdeeCalculator";
import TextToSpeech from "@/components/tools/TextToSpeech";
import TimeCardCalculator from "@/components/tools/TimeCardCalculator";
import TypingSpeedTest from "@/components/tools/TypingSpeedTest";
import UrlEncoder from "@/components/tools/UrlEncoder";
import VideoCompressor from "@/components/tools/VideoCompressor";
import VideoToMp3 from "@/components/tools/VideoToMp3";
import WordUnscrambler from "@/components/tools/WordUnscrambler";
import XmlJsonConverter from "@/components/tools/XmlJsonConverter";
import YamlJsonConverter from "@/components/tools/YamlJsonConverter";

export const toolComponents: Record<string, ComponentType> = {
  "image-converter": () => (
    <FormatConverter defaultOutputFormat="image/png" lockFormat={false} />
  ),
  "image-compressor": ImageCompressor,
  "image-resizer": ImageResizer,
  "image-cropper": ImageCropper,
  "aspect-ratio-finder": AspectRatioFinder,
  "background-remover": BackgroundRemover,
  "favicon-generator": FaviconGenerator,
  "jpg-to-png": () => (
    <FormatConverter
      defaultOutputFormat="image/png"
      accept="image/jpeg,image/jpg"
      lockFormat
      label="Convert JPG to PNG"
    />
  ),
  "png-to-jpg": () => (
    <FormatConverter
      defaultOutputFormat="image/jpeg"
      accept="image/png"
      lockFormat
      label="Convert PNG to JPG"
    />
  ),
  "png-to-webp": () => (
    <FormatConverter
      defaultOutputFormat="image/webp"
      accept="image/png"
      lockFormat
      label="Convert PNG to WebP"
    />
  ),
  "webp-to-png": () => (
    <FormatConverter
      defaultOutputFormat="image/png"
      accept="image/webp"
      lockFormat
      label="Convert WebP to PNG"
    />
  ),
  "qr-code-generator": QrCodeGenerator,
  "wifi-qr-code-generator": WifiQrCodeGenerator,
  "color-converter": ColorConverter,
  "pdf-tools": PdfTools,
  "exif-viewer": ExifViewer,
  "word-counter": WordCounter,
  notepad: Notepad,
  "case-converter": CaseConverter,
  "remove-duplicates": RemoveDuplicates,
  "text-diff": TextDiff,
  "code-comparison": CodeComparison,
  "lorem-ipsum": LoremIpsum,
  "json-formatter": JsonFormatter,
  "json-generator": JsonGenerator,
  "base64-encoder": Base64Tool,
  "markdown-editor": MarkdownEditor,
  "regex-tester": RegexTester,
  "hash-generator": HashGenerator,
  "uuid-generator": UuidGenerator,
  "password-generator": PasswordGenerator,
  "unit-converter": UnitConverter,
  "bmi-calculator": BmiCalculator,
  "age-calculator": AgeCalculator,
  "days-between-dates": DaysBetweenDates,
  "percentage-calculator": PercentageCalculator,
  "fraction-decimal-converter": FractionDecimalConverter,
  "tip-calculator": TipCalculator,
  "loan-calculator": LoanCalculator,
  "debt-payoff-calculator": DebtPayoffCalculator,
  "mortgage-calculator": MortgageCalculator,
  "compound-interest-calculator": CompoundInterestCalculator,
  "roi-calculator": RoiCalculator,
  "retirement-calculator": RetirementCalculator,
  "budget-calculator": BudgetCalculator,
  "sales-tax-calculator": SalesTaxCalculator,
  "income-tax-estimator": IncomeTaxEstimator,
  "currency-converter": CurrencyConverter,
  "salary-hourly-converter": SalaryHourlyConverter,
  "inflation-calculator": InflationCalculator,
  "buying-power-calculator": BuyingPowerCalculator,
  "refinance-calculator": RefinanceCalculator,
  "credit-card-payoff-calculator": CreditCardPayoffCalculator,
  "down-payment-calculator": DownPaymentCalculator,
  "amortization-schedule": AmortizationSchedule,
  "net-worth-calculator": NetWorthCalculator,
  "emergency-fund-calculator": EmergencyFundCalculator,
  "401k-calculator": Contribution401kCalculator,
  "apr-calculator": AprCalculator,
  "discount-markup-calculator": DiscountMarkupCalculator,
  "break-even-calculator": BreakEvenCalculator,
  "timezone-converter": TimezoneConverter,
  timer: TimerTool,
  "name-picker": NamePicker,
  "random-number-generator": RandomNumberGenerator,
  "coin-flip": CoinFlip,
  "dice-roller": DiceRoller,
  "bingo-number-generator": BingoNumberGenerator,
  "list-shuffler": ListShuffler,
  "team-splitter": TeamSplitter,
  "yes-no-picker": YesNoPicker,
  sudoku: SudokuGame,
  wordle: WordleGame,
  "spin-the-wheel": NamePicker,
  "days-from-today": () => <DaysBetweenDates initialMode="from-today" />,
  "profit-margin-calculator": () => (
    <DiscountMarkupCalculator initialMode="margin" lockMode />
  ),
  "ratio-proportion-calculator": RatioProportionCalculator,
  "lcm-calculator": LcmCalculator,
  "gcf-calculator": GcfCalculator,
  "final-grade-calculator": () => <GradeCalculator mode="final" />,
  "weighted-grade-calculator": () => <GradeCalculator mode="weighted" />,
  "test-grade-calculator": () => <GradeCalculator mode="test" />,
  "gpa-calculator": GpaCalculator,
  "prime-factor-calculator": PrimeFactorCalculator,
  "slope-calculator": SlopeCalculator,
  "area-of-circle": () => <AreaVolumeCalculator shape="circle" />,
  "area-of-rectangle": () => <AreaVolumeCalculator shape="rectangle" />,
  "area-of-triangle": () => <AreaVolumeCalculator shape="triangle" />,
  "area-of-trapezoid": () => <AreaVolumeCalculator shape="trapezoid" />,
  "volume-of-sphere": () => <AreaVolumeCalculator shape="sphere" />,
  "volume-of-cylinder": () => <AreaVolumeCalculator shape="cylinder" />,
  "volume-of-cone": () => <AreaVolumeCalculator shape="cone" />,
  "volume-of-cube": () => <AreaVolumeCalculator shape="cube" />,
  "volume-of-rectangular-prism": () => (
    <AreaVolumeCalculator shape="rectangular-prism" />
  ),
  "volume-of-pyramid": () => <AreaVolumeCalculator shape="pyramid" />,
  "number-base-converter": NumberBaseConverter,
  "binary-to-decimal": () => (
    <NumberBaseConverter fromBase={2} toBase={10} />
  ),
  "decimal-to-binary": () => (
    <NumberBaseConverter fromBase={10} toBase={2} />
  ),
  "binary-to-hex": () => <NumberBaseConverter fromBase={2} toBase={16} />,
  "hex-to-binary": () => <NumberBaseConverter fromBase={16} toBase={2} />,
  "decimal-to-hex": () => <NumberBaseConverter fromBase={10} toBase={16} />,
  "hex-to-decimal": () => <NumberBaseConverter fromBase={16} toBase={10} />,
  "decimal-to-octal": () => <NumberBaseConverter fromBase={10} toBase={8} />,
  "octal-to-decimal": () => <NumberBaseConverter fromBase={8} toBase={10} />,
  "text-to-binary": () => (
    <NumberBaseConverter fromBase="text" toBase={2} />
  ),
  "binary-to-text": () => (
    <NumberBaseConverter fromBase={2} toBase="text" />
  ),
  "time-card-calculator": TimeCardCalculator,
  "military-time-converter": MilitaryTimeConverter,
  "scientific-calculator": ScientificCalculator,
  "fancy-text-generator": FancyTextGenerator,
  "fancy-text-bold": () => <FancyTextGenerator style="bold" />,
  "fancy-text-italic": () => <FancyTextGenerator style="italic" />,
  "fancy-text-script": () => <FancyTextGenerator style="script" />,
  "fancy-text-small-caps": () => <FancyTextGenerator style="small-caps" />,
  "fancy-text-upside-down": () => <FancyTextGenerator style="upside-down" />,
  "fancy-text-bubble": () => <FancyTextGenerator style="bubble" />,
  "fancy-text-monospace": () => <FancyTextGenerator style="monospace" />,
  "fancy-text-fullwidth": () => <FancyTextGenerator style="fullwidth" />,
  "word-unscrambler": WordUnscrambler,
  "typing-speed-test": TypingSpeedTest,
  "typing-speed-test-numbers": () => <TypingSpeedTest variant="numbers" />,
  "name-generator-band": () => <NameGenerator type="band" />,
  "name-generator-podcast": () => <NameGenerator type="podcast" />,
  "name-generator-dnd": () => <NameGenerator type="dnd" />,
  "name-generator-clan": () => <NameGenerator type="clan" />,
  "name-generator-gamer-tag": () => <NameGenerator type="gamer-tag" />,
  "name-generator-business": () => <NameGenerator type="business" />,
  "name-generator-baby": () => <NameGenerator type="baby" />,
  "name-generator-pet": () => <NameGenerator type="pet" />,
  "text-to-speech": TextToSpeech,
  "height-comparison": HeightComparison,
  "yaml-to-json": YamlJsonConverter,
  "csv-to-json": CsvJsonConverter,
  "xml-to-json": XmlJsonConverter,
  "jwt-decoder": JwtDecoder,
  "url-encoder": UrlEncoder,
  "html-minifier": () => <CodeMinifier kind="html" />,
  "css-minifier": () => <CodeMinifier kind="css" />,
  "js-minifier": () => <CodeMinifier kind="js" />,
  "webp-to-jpg": () => (
    <FormatConverter
      defaultOutputFormat="image/jpeg"
      accept="image/webp"
      lockFormat
      label="Convert WebP to JPG"
    />
  ),
  "jpg-to-webp": () => (
    <FormatConverter
      defaultOutputFormat="image/webp"
      accept="image/jpeg,image/jpg"
      lockFormat
      label="Convert JPG to WebP"
    />
  ),
  "avif-to-jpg": () => (
    <FormatConverter
      defaultOutputFormat="image/jpeg"
      accept="image/avif,.avif"
      lockFormat
      label="Convert AVIF to JPG"
    />
  ),
  "avif-to-png": () => (
    <FormatConverter
      defaultOutputFormat="image/png"
      accept="image/avif,.avif"
      lockFormat
      label="Convert AVIF to PNG"
    />
  ),
  "svg-to-png": () => (
    <FormatConverter
      defaultOutputFormat="image/png"
      accept="image/svg+xml,.svg"
      lockFormat
      label="Convert SVG to PNG"
      svgSource
    />
  ),
  "png-to-ico": () => (
    <FormatConverter
      defaultOutputFormat="image/x-icon"
      accept="image/png"
      lockFormat
      label="Convert PNG to ICO"
    />
  ),
  "tiff-to-jpg": () => (
    <FormatConverter
      defaultOutputFormat="image/jpeg"
      accept="image/tiff,.tif,.tiff"
      lockFormat
      label="Convert TIFF to JPG"
    />
  ),
  "heic-to-jpg": () => (
    <FormatConverter
      defaultOutputFormat="image/jpeg"
      accept=".heic,.heif,image/heic,image/heif"
      lockFormat
      label="Convert HEIC to JPG"
      heicSource
    />
  ),
  "heic-to-jpg-under-1mb": HeicToJpgUnder1Mb,
  "heic-to-png": () => (
    <FormatConverter
      defaultOutputFormat="image/png"
      accept=".heic,.heif,image/heic,image/heif"
      lockFormat
      label="Convert HEIC to PNG"
      heicSource
    />
  ),
  "color-palette-generator": () => <ColorPaletteGenerator mode="palette" />,
  "contrast-checker": () => <ColorPaletteGenerator mode="contrast" />,
  "gradient-generator": () => <ColorPaletteGenerator mode="gradient" />,
  "invoice-generator": () => <InvoiceGenerator docType="invoice" />,
  "receipt-generator": () => <InvoiceGenerator docType="receipt" />,
  "quote-generator": () => <InvoiceGenerator docType="quote" />,
  "signature-generator": SignatureGenerator,
  "email-signature-generator": EmailSignatureGenerator,
  "meme-generator": MemeGenerator,
  "printable-calendar": PrintableCalendar,
  "printable-calendar-2026": () => <PrintableCalendar year={2026} />,
  "printable-calendar-2027": () => <PrintableCalendar year={2027} />,
  "printable-calendar-january-2027": () => (
    <PrintableCalendar
      year={2027}
      month={1}
      monthNotes={[
        "Fri Jan 1 — New Year’s Day",
        "Mon Jan 18 — Martin Luther King Jr. Day (US)",
        "Use empty cells for resolution / habit checkboxes",
      ]}
    />
  ),
  "printable-calendar-february-2027": () => (
    <PrintableCalendar
      year={2027}
      month={2}
      monthNotes={[
        "Non-leap February — 28 days only",
        "Sun Feb 14 — Valentine’s Day",
        "Mon Feb 15 — Presidents’ Day (US)",
      ]}
    />
  ),
  "printable-calendar-march-2027": () => (
    <PrintableCalendar
      year={2027}
      month={3}
      monthNotes={[
        "Mon Mar 1 — month starts Monday",
        "Sun Mar 14 — US daylight saving time begins (most states)",
        "Wed Mar 17 — St. Patrick’s Day",
        "Around Sat Mar 20 — March equinox (timezone-dependent)",
      ]}
    />
  ),
  "printable-calendar-april-2027": () => (
    <PrintableCalendar
      year={2027}
      month={4}
      monthNotes={[
        "Thu Apr 1 — month starts Thursday (30 days)",
        "Verify IRS tax deadline for 2027 (often around Apr 15)",
        "Thu Apr 22 — Earth Day",
        "Highlight a “documents week” before the tax deadline after printing",
      ]}
    />
  ),
  "image-to-text": ImageToText,
  "tdee-calculator": TdeeCalculator,
  "bmr-calculator": BmrCalculator,
  "macro-calculator": MacroCalculator,
  "due-date-calculator": DueDateCalculator,
  "concrete-calculator": () => <HomeDiyCalculator kind="concrete" />,
  "square-footage-calculator": () => (
    <HomeDiyCalculator kind="square-footage" />
  ),
  "roof-pitch-calculator": () => <HomeDiyCalculator kind="roof-pitch" />,
  "deck-calculator": () => <HomeDiyCalculator kind="deck" />,
  "mulch-calculator": () => <HomeDiyCalculator kind="mulch" />,
  "paint-calculator": () => <HomeDiyCalculator kind="paint" />,
  "tile-calculator": () => <HomeDiyCalculator kind="tile" />,
  "fence-calculator": () => <HomeDiyCalculator kind="fence" />,
  "paycheck-calculator": PaycheckCalculator,
  "etsy-fee-calculator": () => <SellerFeeCalculator marketplace="etsy" />,
  "amazon-fba-fee-calculator": () => (
    <SellerFeeCalculator marketplace="amazon-fba" />
  ),
  "ebay-fee-calculator": () => <SellerFeeCalculator marketplace="ebay" />,
  "paypal-fee-calculator": () => <SellerFeeCalculator marketplace="paypal" />,
  "etsy-digital-download-fee-calculator": EtsyDigitalDownloadFeeCalculator,
  "3d-print-cost-calculator": PrintCostCalculator,
  "pod-profit-calculator": PodProfitCalculator,
  "amazon-fba-vs-fbm-calculator": AmazonFbaVsFbmCalculator,
  "video-to-mp3": VideoToMp3,
  "mp4-to-mp3": VideoToMp3,
  "video-compressor": VideoCompressor,
  "audio-cutter": AudioCutter,
  "device-test-mic": () => <DeviceTestPack test="mic" />,
  "device-test-webcam": () => <DeviceTestPack test="webcam" />,
  "device-test-keyboard": () => <DeviceTestPack test="keyboard" />,
  "device-test-cps": () => <DeviceTestPack test="cps" />,
  "device-test-dead-pixel": () => <DeviceTestPack test="dead-pixel" />,
  "device-test-pack": () => <DeviceTestPack test="all" />,
};

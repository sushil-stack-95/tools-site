'use client';
import dynamic from 'next/dynamic';

const m = (loader) => dynamic(loader, { loading: () => <p className="muted">Loading tool...</p> });

export const TOOL_COMPONENTS = {
  'emi-calculator': m(() => import('./EmiCalculator')),
  'sip-calculator': m(() => import('./SipCalculator')),
  'gst-calculator': m(() => import('./GstCalculator')),
  'income-tax-calculator': m(() => import('./IncomeTaxCalculator')),
  'fd-calculator': m(() => import('./FdCalculator')),
  'ppf-calculator': m(() => import('./PpfCalculator')),
  'image-compressor': m(() => import('./ImageCompressor')),
  'image-resizer': m(() => import('./ImageResizer')),
  'jpg-to-png': m(() => import('./JpgToPng')),
  'image-to-pdf': m(() => import('./ImageToPdf')),
  'merge-pdf': m(() => import('./MergePdf')),
  'split-pdf': m(() => import('./SplitPdf')),
  'compress-pdf': m(() => import('./CompressPdf')),
  'edit-pdf': dynamic(() => import('./EditPdf'), { ssr: false, loading: () => <p className="muted">Loading PDF Editor...</p> }),
  'age-calculator': m(() => import('./AgeCalculator')),
  'percentage-calculator': m(() => import('./PercentageCalculator')),
  'json-formatter': m(() => import('./JsonFormatter')),
  'word-counter': m(() => import('./WordCounter')),
  'password-generator': m(() => import('./PasswordGenerator')),
  'base64-encoder': m(() => import('./Base64Tool')),
  'bmi-calculator': m(() => import('./BmiCalculator')),
  'unit-converter': m(() => import('./UnitConverter')),
  'pdf-to-jpg': dynamic(() => import('./PdfToJpg'), { ssr: false, loading: () => <p className="muted">Loading tool...</p> }),
  'text-to-speech': m(() => import('./TextToSpeech')),
  'color-picker': m(() => import('./ColorPicker')),
  'qr-code-generator': m(() => import('./QrCodeGenerator')),
  'sign-pdf': m(() => import('./SignPdf')),
  'remove-background': m(() => import('./RemoveBackground')),
  'excel-editor': dynamic(() => import('./ExcelEditor'), { ssr: false, loading: () => <p className="muted">Loading Excel Editor...</p> }),
  'ocr-scanner': dynamic(() => import('./OcrScanner'), { ssr: false, loading: () => <p className="muted">Loading OCR Scanner...</p> }),
  'drone-show': dynamic(() => import('./DroneShow'), { ssr: false, loading: () => <p className="muted">Loading Drone Show...</p> }),
  'exam-photo-maker': m(() => import('./ExamPhotoMaker')),
  'passport-photo-sheet': m(() => import('./PassportPhotoSheet')),
  'krutidev-to-unicode': m(() => import('./KrutiDevConverter')),
  'upi-qr-generator': m(() => import('./UpiQrGenerator')),
  'exif-remover': m(() => import('./ExifRemover')),
  'text-encryptor': m(() => import('./TextEncryptor')),
  'fake-data-generator': m(() => import('./FakeDataGenerator')),
  'audio-visualizer': m(() => import('./AudioVisualizer')),
  'screen-recorder': m(() => import('./ScreenRecorder')),
  'instagram-grid-splitter': m(() => import('./InstagramGridSplitter')),
  'thumbnail-previewer': m(() => import('./ThumbnailPreviewer')),
  'salary-calculator': m(() => import('./SalaryCalculator')),
  'rent-receipt-generator': m(() => import('./RentReceiptGenerator')),
  'diff-checker': m(() => import('./DiffChecker')),
  'app-icon-generator': m(() => import('./AppIconGenerator')),
};

export default function ToolRenderer({ slug, dict, lang }) {
  const C = TOOL_COMPONENTS[slug];
  return C ? <C dict={dict} lang={lang} /> : null;
}
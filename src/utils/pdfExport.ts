import jsPDF from 'jspdf';
import html2canvas from 'html2canvas-pro';
import { CoverPageData, AssignmentCoverData } from '../types';
import { downloadBlob, sanitizeFilenamePart } from './downloadHelper';

async function waitForFontsReady(): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise<void>((resolve) => setTimeout(resolve, 1500)),
    ]);
  }
}

async function renderElementToCanvas(clone: HTMLElement): Promise<HTMLCanvasElement> {
  const baseOptions = {
    useCORS: true,
    allowTaint: false,
    logging: false,
    backgroundColor: '#ffffff',
    width: 794,
    height: 1123,
    scrollX: 0,
    scrollY: 0,
    windowWidth: 1280,
    windowHeight: 1400,
  };

  try {
    const canvas = await html2canvas(clone, {
      ...baseOptions,
      scale: 2.5,
    });
    if (canvas.width > 0 && canvas.height > 0) {
      return canvas;
    }
  } catch (err) {
    console.warn('High-DPI html2canvas capture failed, retrying at 1.5x scale:', err);
  }

  const fallbackCanvas = await html2canvas(clone, {
    ...baseOptions,
    scale: 1.5,
  });
  if (fallbackCanvas.width === 0 || fallbackCanvas.height === 0) {
    throw new Error('Rendered canvas has zero dimensions');
  }
  return fallbackCanvas;
}

async function captureElementToPdf(element: HTMLElement, cloneId: string): Promise<jsPDF> {
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.top = '0';
  container.style.left = '-12000px';
  container.style.width = '794px';
  container.style.height = '1123px';
  container.style.zIndex = '-99999';
  container.style.overflow = 'hidden';
  container.style.opacity = '1';
  container.style.pointerEvents = 'none';

  const clone = element.cloneNode(true) as HTMLElement;
  clone.id = cloneId;
  clone.style.position = 'static';
  clone.style.transform = 'none';
  clone.style.margin = '0';
  clone.style.width = '794px';
  clone.style.height = '1123px';
  clone.style.display = 'flex';
  clone.style.flexDirection = 'column';
  clone.style.justifyContent = 'space-between';
  clone.style.boxShadow = 'none';

  container.appendChild(clone);
  document.body.appendChild(container);

  try {
    await waitForFontsReady();
    await new Promise((resolve) => setTimeout(resolve, 60));

    const canvas = await renderElementToCanvas(clone);

    let imgFormat: 'PNG' | 'JPEG' = 'PNG';
    let imgData = canvas.toDataURL('image/png');
    if (!imgData || !imgData.startsWith('data:image/png')) {
      imgFormat = 'JPEG';
      imgData = canvas.toDataURL('image/jpeg', 0.95);
    }

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    pdf.addImage(imgData, imgFormat, 0, 0, 210, 297, undefined, 'FAST');
    return pdf;
  } finally {
    if (container.parentNode) {
      container.parentNode.removeChild(container);
    }
  }
}

export async function exportAssignmentToPdf(
  element: HTMLElement,
  data: AssignmentCoverData
): Promise<void> {
  const pdf = await captureElementToPdf(element, 'assignment-cover-page-a4-pdf-clone');
  const sanitizedCode = sanitizeFilenamePart(data.courseCode, 'Assignment');
  const sanitizedId = sanitizeFilenamePart(data.studentId, '24108116');
  const fileName = `UAP_${sanitizedCode}_Assignment_${sanitizedId}.pdf`;
  const blob = pdf.output('blob');
  downloadBlob(blob, fileName);
}

export async function exportCtToPdf(
  element: HTMLElement,
  data: { courseCode?: string; studentId?: string }
): Promise<void> {
  const pdf = await captureElementToPdf(element, 'ct-cover-page-a4-pdf-clone');
  const sanitizedCode = sanitizeFilenamePart(data.courseCode, 'CT');
  const sanitizedId = sanitizeFilenamePart(data.studentId, '24108116');
  const fileName = `UAP_CT_Cover_${sanitizedCode}_${sanitizedId}.pdf`;
  const blob = pdf.output('blob');
  downloadBlob(blob, fileName);
}

export async function exportToPdf(
  element: HTMLElement,
  data: CoverPageData
): Promise<void> {
  const pdf = await captureElementToPdf(element, 'cover-page-a4-pdf-clone');
  const sanitizedCode = sanitizeFilenamePart(data.courseCode, 'EEE102');
  const sanitizedExp = sanitizeFilenamePart(data.expNo, 'Lab');
  const sanitizedId = sanitizeFilenamePart(data.studentId, 'Report');
  const fileName = `UAP_${sanitizedCode}_CoverPage_Exp${sanitizedExp}_${sanitizedId}.pdf`;
  const blob = pdf.output('blob');
  downloadBlob(blob, fileName);
}

export async function generateCoverPdfBlob(element: HTMLElement): Promise<Blob> {
  const pdf = await captureElementToPdf(element, 'cover-page-a4-blob-clone');
  return pdf.output('blob');
}

export function printCoverPage(): void {
  try {
    window.print();
  } catch (e) {
    console.warn('Direct window.print() failed:', e);
  }
}

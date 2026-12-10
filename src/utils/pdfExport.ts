import jsPDF from 'jspdf';
import { CoverPageData, AssignmentCoverData, CtCoverData } from '../types';
import { UAP_ALL_DEPARTMENTS } from '../data/assignmentData';
import { getUapLogoPngBytes } from '../components/UapLogo';
import { downloadBlob, sanitizeFilenamePart } from './downloadHelper';

interface MiddleRowSpec {
  label: string;
  value: string;
  boldValue?: boolean;
}

interface StudentRowSpec {
  label: string;
  value: string;
  boldValue?: boolean;
}

interface VectorCoverSpec {
  universityName: string;
  departmentHeader: string;
  subtitle: string;
  borderStyle: 'single' | 'double' | 'bold' | 'none';
  middleRows: MiddleRowSpec[];
  studentRows: StudentRowSpec[];
  instructorName: string;
  instructorDesignation: string;
  instructorDepartment: string;
}

let cachedLogoBytes: Uint8Array | null = null;

async function getCachedLogoPngBytes(): Promise<Uint8Array | null> {
  if (cachedLogoBytes) return cachedLogoBytes;
  try {
    const bytes = await getUapLogoPngBytes();
    if (bytes && bytes.length > 0) {
      cachedLogoBytes = bytes;
      return bytes;
    }
  } catch (err) {
    console.warn('Could not rasterize UAP logo for PDF, continuing without emblem:', err);
  }
  return null;
}

/**
 * Normalizes Unicode punctuation to WinAnsi-safe ASCII equivalents so
 * standard PDF Times fonts never display garbled characters.
 */
function sanitizePdfText(text: string | undefined | null): string {
  if (!text) return '';
  return text
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/[\u2018\u2019\u201A]/g, "'")
    .replace(/[\u201C\u201D\u201E]/g, '"')
    .replace(/\u2026/g, '...')
    .replace(/\u00A0/g, ' ')
    .replace(/[^\u0020-\u007E\u00A0-\u00FF]/g, '');
}

function formatSubmissionDate(dateStr: string): string {
  if (!dateStr) return '24 October, 2026';
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    try {
      const [year, month, day] = dateStr.split('-');
      const date = new Date(parseInt(year, 10), parseInt(month, 10) - 1, parseInt(day, 10));
      return date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  }
  return dateStr;
}

function resolveAssignmentDepartment(deptInput?: string): string {
  const raw = (deptInput || '').trim();
  const match = UAP_ALL_DEPARTMENTS.find(
    (d) =>
      d.shortCode.toLowerCase() === raw.toLowerCase() ||
      d.id.toLowerCase() === raw.toLowerCase() ||
      d.name.toLowerCase() === raw.toLowerCase()
  );
  if (match) return match.fullDeptName.toUpperCase();
  if (raw) {
    return raw.toUpperCase().startsWith('DEPARTMENT OF')
      ? raw.toUpperCase()
      : `DEPARTMENT OF ${raw.toUpperCase()}`;
  }
  return 'DEPARTMENT OF ELECTRICAL AND ELECTRONIC ENGINEERING';
}

function drawPageBorder(pdf: jsPDF, borderStyle: VectorCoverSpec['borderStyle']): void {
  if (borderStyle === 'none') return;

  pdf.setDrawColor(0, 0, 0);
  const x = 10;
  const y = 10;
  const w = 190;
  const h = 277;

  if (borderStyle === 'double') {
    pdf.setLineWidth(0.45);
    pdf.rect(x, y, w, h, 'S');
    pdf.rect(x + 1.4, y + 1.4, w - 2.8, h - 2.8, 'S');
  } else if (borderStyle === 'bold') {
    pdf.setLineWidth(1.05);
    pdf.rect(x, y, w, h, 'S');
  } else {
    pdf.setLineWidth(0.55);
    pdf.rect(x, y, w, h, 'S');
  }
}

async function buildVectorCoverPdf(spec: VectorCoverSpec): Promise<jsPDF> {
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  // Crisp white page background
  pdf.setFillColor(255, 255, 255);
  pdf.rect(0, 0, 210, 297, 'F');

  // Outer A4 border
  drawPageBorder(pdf, spec.borderStyle);

  pdf.setTextColor(0, 0, 0);
  const centerX = 105;
  const headerMaxWidth = 166;
  let y = 20;

  // 1. UAP Emblem Logo (centered 26mm x 26mm)
  const logoBytes = await getCachedLogoPngBytes();
  if (logoBytes) {
    pdf.addImage(logoBytes, 'PNG', centerX - 13, y, 26, 26, undefined, 'FAST');
    y += 33.5;
  } else {
    y += 8;
  }

  // 2. University Name
  pdf.setFont('times', 'bold');
  pdf.setFontSize(17);
  const uniLines = pdf.splitTextToSize(
    sanitizePdfText(spec.universityName).toUpperCase(),
    headerMaxWidth
  ) as string[];
  for (const line of uniLines) {
    pdf.text(line, centerX, y, { align: 'center' });
    y += 6.6;
  }

  // 3. Department Header
  y += 0.5;
  pdf.setFont('times', 'bold');
  pdf.setFontSize(12.5);
  const deptLines = pdf.splitTextToSize(
    sanitizePdfText(spec.departmentHeader).toUpperCase(),
    headerMaxWidth
  ) as string[];
  for (const line of deptLines) {
    pdf.text(line, centerX, y, { align: 'center' });
    y += 5.3;
  }

  // 4. Short centered divider rule
  pdf.setDrawColor(35, 35, 35);
  pdf.setLineWidth(0.45);
  pdf.line(centerX - 17, y - 0.8, centerX + 17, y - 0.8);
  y += 6.2;

  // 5. Subtitle (e.g. ASSIGNMENT - SPRING 2026)
  pdf.setFont('times', 'bold');
  pdf.setFontSize(13);
  const subtitleLines = pdf.splitTextToSize(
    sanitizePdfText(spec.subtitle).toUpperCase(),
    headerMaxWidth
  ) as string[];
  for (const line of subtitleLines) {
    pdf.text(line, centerX, y, { align: 'center' });
    y += 5.8;
  }

  const headerBottomY = y + 3;

  // Measure Footer Columns so bottom block is anchored cleanly at bottom of A4 border
  const leftColX = 25;
  const leftColonX = 51.5;
  const leftValX = 55;
  const leftValMaxW = 58;

  const rightColX = 119;
  const rightColMaxW = 66;

  // Pre-measure Left Column height
  pdf.setFontSize(10.5);
  const studentLineH = 4.9;
  const studentRowGap = 1.6;
  const measuredStudentRows = spec.studentRows.map((row) => {
    pdf.setFont('times', row.boldValue ? 'bold' : 'normal');
    const valLines = pdf.splitTextToSize(sanitizePdfText(row.value), leftValMaxW) as string[];
    return { ...row, valLines };
  });
  let leftColH = 8; // heading + underline + spacing
  for (const r of measuredStudentRows) {
    leftColH += Math.max(1, r.valLines.length) * studentLineH + studentRowGap;
  }

  // Pre-measure Right Column height
  pdf.setFont('times', 'bold');
  pdf.setFontSize(11);
  const instNameLines = pdf.splitTextToSize(
    sanitizePdfText(spec.instructorName),
    rightColMaxW
  ) as string[];
  pdf.setFont('times', 'normal');
  pdf.setFontSize(10.5);
  const instDesigLines = pdf.splitTextToSize(
    sanitizePdfText(spec.instructorDesignation),
    rightColMaxW
  ) as string[];
  const instDeptLines = pdf.splitTextToSize(
    sanitizePdfText(spec.instructorDepartment),
    rightColMaxW
  ) as string[];
  pdf.setFontSize(9.8);
  const instUniLines = pdf.splitTextToSize('UNIVERSITY OF ASIA PACIFIC', rightColMaxW) as string[];

  const rightColH =
    8 +
    instNameLines.length * 4.8 +
    1.0 +
    instDesigLines.length * 4.6 +
    0.8 +
    instDeptLines.length * 4.6 +
    0.8 +
    instUniLines.length * 4.5;

  const footerContentH = Math.max(leftColH, rightColH);
  const footerBottomTargetY = 272;
  const footerTopRuleY = footerBottomTargetY - footerContentH - 5.5;

  // Measure Middle Key-Value Rows
  const midLabelX = 25;
  const midColonX = 81;
  const midValX = 85;
  const midValMaxW = 100;
  const midLineH = 5.4;

  pdf.setFontSize(11.5);
  const measuredMiddleRows = spec.middleRows.map((row) => {
    pdf.setFont('times', row.boldValue ? 'bold' : 'normal');
    const valLines = pdf.splitTextToSize(sanitizePdfText(row.value), midValMaxW) as string[];
    return { ...row, valLines };
  });

  const computeMiddleHeight = (rowGap: number) =>
    measuredMiddleRows.reduce(
      (acc, r) => acc + Math.max(1, r.valLines.length) * midLineH + rowGap,
      0
    );

  let midRowGap = 4.2;
  let midTotalH = computeMiddleHeight(midRowGap);
  const availableMidSpace = footerTopRuleY - headerBottomY;
  if (midTotalH > availableMidSpace - 10) {
    midRowGap = 2.6;
    midTotalH = computeMiddleHeight(midRowGap);
  }

  let midY = Math.max(
    headerBottomY + 8,
    headerBottomY + (availableMidSpace - midTotalH) / 2 + 2
  );

  // Draw Middle Key-Value Rows
  pdf.setFontSize(11.5);
  for (const row of measuredMiddleRows) {
    pdf.setFont('times', 'bold');
    pdf.text(sanitizePdfText(row.label).toUpperCase(), midLabelX, midY);
    pdf.text(':', midColonX, midY, { align: 'center' });

    pdf.setFont('times', row.boldValue ? 'bold' : 'normal');
    let lineY = midY;
    for (const line of row.valLines) {
      pdf.text(line, midValX, lineY);
      lineY += midLineH;
    }
    midY += Math.max(1, row.valLines.length) * midLineH + midRowGap;
  }

  // Draw Footer Separator Line
  const actualFooterRuleY = Math.max(footerTopRuleY, midY + 4);
  pdf.setDrawColor(165, 165, 165);
  pdf.setLineWidth(0.28);
  pdf.line(25, actualFooterRuleY, 185, actualFooterRuleY);

  const colStartY = actualFooterRuleY + 6.5;

  // Draw Left Column: SUBMITTED BY:
  pdf.setFont('times', 'bold');
  pdf.setFontSize(11);
  const subByHeading = 'SUBMITTED BY:';
  pdf.text(subByHeading, leftColX, colStartY);
  const subByW = pdf.getTextWidth(subByHeading);
  pdf.setDrawColor(90, 90, 90);
  pdf.setLineWidth(0.28);
  pdf.line(leftColX, colStartY + 1.1, leftColX + subByW, colStartY + 1.1);

  let leftY = colStartY + 7.5;
  pdf.setFontSize(10.5);
  for (const row of measuredStudentRows) {
    pdf.setFont('times', 'bold');
    pdf.text(sanitizePdfText(row.label).toUpperCase(), leftColX, leftY);
    pdf.text(':', leftColonX, leftY, { align: 'center' });

    pdf.setFont('times', row.boldValue ? 'bold' : 'normal');
    let rY = leftY;
    for (const line of row.valLines) {
      pdf.text(line, leftValX, rY);
      rY += studentLineH;
    }
    leftY += Math.max(1, row.valLines.length) * studentLineH + studentRowGap;
  }

  // Draw Right Column: SUBMITTED TO:
  pdf.setFont('times', 'bold');
  pdf.setFontSize(11);
  const subToHeading = 'SUBMITTED TO:';
  pdf.text(subToHeading, rightColX, colStartY);
  const subToW = pdf.getTextWidth(subToHeading);
  pdf.line(rightColX, colStartY + 1.1, rightColX + subToW, colStartY + 1.1);

  let rightY = colStartY + 7.5;
  pdf.setFont('times', 'bold');
  pdf.setFontSize(11);
  for (const line of instNameLines) {
    pdf.text(line, rightColX, rightY);
    rightY += 4.8;
  }
  rightY += 1.0;

  pdf.setFont('times', 'normal');
  pdf.setFontSize(10.5);
  for (const line of instDesigLines) {
    pdf.text(line, rightColX, rightY);
    rightY += 4.6;
  }
  rightY += 0.8;

  for (const line of instDeptLines) {
    pdf.text(line, rightColX, rightY);
    rightY += 4.6;
  }
  rightY += 0.8;

  pdf.setFontSize(9.8);
  for (const line of instUniLines) {
    pdf.text(line, rightColX, rightY);
    rightY += 4.5;
  }

  return pdf;
}

function buildAssignmentSpec(data: AssignmentCoverData): VectorCoverSpec {
  const courseName = data.courseName || data.courseTitle || 'Electrical Circuit';
  const courseCode = data.courseCode || 'EEE 101';
  const assignmentName = data.assignmentName || data.assignmentTopic || 'Assignment Name';
  const academicSession = data.academicSession || 'Spring 2026';
  const displayDate = formatSubmissionDate(data.submissionDate);

  return {
    universityName: data.universityName || 'UNIVERSITY OF ASIA PACIFIC',
    departmentHeader: resolveAssignmentDepartment(data.department),
    subtitle: `ASSIGNMENT - ${academicSession.toUpperCase()}`,
    borderStyle: data.borderStyle || 'single',
    middleRows: [
      { label: 'COURSE NAME', value: courseName, boldValue: true },
      { label: 'COURSE CODE', value: courseCode, boldValue: true },
      { label: 'ASSIGNMENT NAME', value: assignmentName, boldValue: false },
      { label: 'ACADEMIC SESSION', value: academicSession, boldValue: true },
      { label: 'DATE OF SUBMISSION', value: displayDate, boldValue: false },
    ],
    studentRows: [
      { label: 'NAME', value: data.studentName || 'Md. Abdullah Sarkar Shihab', boldValue: true },
      { label: 'REG. NO.', value: data.studentId || '24108116', boldValue: false },
      { label: 'SECTION', value: data.section || 'C', boldValue: false },
    ],
    instructorName: (data.instructorName || 'Lecturer Name').toUpperCase(),
    instructorDesignation: data.instructorDesignation || 'Associate Professor',
    instructorDepartment: data.instructorDepartment || 'Department of EEE',
  };
}

function buildLabCoverSpec(data: CoverPageData): VectorCoverSpec {
  return {
    universityName: data.universityName || 'UNIVERSITY OF ASIA PACIFIC',
    departmentHeader: data.department || 'DEPARTMENT OF CSE',
    subtitle: (data.reportType || 'Lab Report - Spring 2026').toUpperCase(),
    borderStyle: data.borderStyle || 'single',
    middleRows: [
      { label: 'COURSE CODE', value: data.courseCode || 'EEE 102', boldValue: true },
      { label: 'COURSE TITLE', value: data.courseTitle || 'Electrical Circuits Lab', boldValue: true },
      { label: 'EXPERIMENT NO.', value: data.expNo || '01', boldValue: false },
      {
        label: 'EXPERIMENT NAME',
        value: data.expName || "Verification of Ohm's Law and Kirchhoff's Voltage and Current Laws",
        boldValue: false,
      },
      { label: 'DATE OF PERFORMANCE', value: data.performanceDate || '15 February, 2026', boldValue: false },
      { label: 'DATE OF SUBMISSION', value: data.submissionDate || '22 February, 2026', boldValue: false },
    ],
    studentRows: [
      { label: 'NAME', value: (data.studentName || 'STUDENT NAME').toUpperCase(), boldValue: true },
      { label: 'STUDENT ID', value: data.studentId || '25201125', boldValue: false },
      { label: 'SEMESTER', value: data.semester || '1st Year 2nd Semester', boldValue: false },
      { label: 'SECTION', value: data.section || 'A', boldValue: false },
      { label: 'GROUP', value: data.group || 'A1', boldValue: false },
    ],
    instructorName: (data.instructorName || 'M. ABDULLAH AL-AMIN').toUpperCase(),
    instructorDesignation: (data.instructorDesignation || 'ASSISTANT PROFESSOR').toUpperCase(),
    instructorDepartment: (data.instructorDepartment || 'DEPARTMENT OF EEE, UAP').toUpperCase(),
  };
}

function buildCtCoverSpec(data: CtCoverData): VectorCoverSpec {
  const courseTitle = data.courseTitle || 'Data Structures and Algorithms';
  const courseCode = data.courseCode || 'CSE 201';
  const ctNumber = data.ctNumber || 'Class Test - 01';
  const semester = data.semester || 'Spring 2026';

  return {
    universityName: data.universityName || 'UNIVERSITY OF ASIA PACIFIC',
    departmentHeader: data.department || 'DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING',
    subtitle: `${ctNumber.toUpperCase()} - ${semester.toUpperCase()}`,
    borderStyle: data.borderStyle || 'single',
    middleRows: [
      { label: 'COURSE TITLE', value: courseTitle, boldValue: true },
      { label: 'COURSE CODE', value: courseCode, boldValue: true },
      { label: 'CLASS TEST NO.', value: ctNumber, boldValue: true },
      { label: 'SECTION', value: data.section || 'A', boldValue: true },
      { label: 'DATE OF CT', value: data.date || '25 October 2026', boldValue: false },
    ],
    studentRows: [
      { label: 'NAME', value: data.studentName || 'Your Name', boldValue: true },
      { label: 'REG. NO.', value: data.studentId || '24108116', boldValue: false },
      { label: 'SECTION', value: data.section || 'A', boldValue: false },
    ],
    instructorName: data.instructorName || 'Lecturer Name',
    instructorDesignation: data.instructorDesignation || 'Lecturer',
    instructorDepartment: data.instructorDepartment || 'Department of CSE',
  };
}

export async function exportAssignmentToPdf(data: AssignmentCoverData): Promise<void> {
  const pdf = await buildVectorCoverPdf(buildAssignmentSpec(data));
  const sanitizedCode = sanitizeFilenamePart(data.courseCode, 'Assignment');
  const sanitizedId = sanitizeFilenamePart(data.studentId, '24108116');
  const fileName = `UAP_${sanitizedCode}_Assignment_${sanitizedId}.pdf`;
  downloadBlob(pdf.output('blob'), fileName);
}

export async function exportCtToPdf(data: CtCoverData): Promise<void> {
  const pdf = await buildVectorCoverPdf(buildCtCoverSpec(data));
  const sanitizedCode = sanitizeFilenamePart(data.courseCode, 'CT');
  const sanitizedId = sanitizeFilenamePart(data.studentId, '24108116');
  const fileName = `UAP_CT_Cover_${sanitizedCode}_${sanitizedId}.pdf`;
  downloadBlob(pdf.output('blob'), fileName);
}

export async function exportToPdf(data: CoverPageData): Promise<void> {
  const pdf = await buildVectorCoverPdf(buildLabCoverSpec(data));
  const sanitizedCode = sanitizeFilenamePart(data.courseCode, 'EEE102');
  const sanitizedExp = sanitizeFilenamePart(data.expNo, 'Lab');
  const sanitizedId = sanitizeFilenamePart(data.studentId, 'Report');
  const fileName = `UAP_${sanitizedCode}_CoverPage_Exp${sanitizedExp}_${sanitizedId}.pdf`;
  downloadBlob(pdf.output('blob'), fileName);
}

export async function generateCoverPdfBlob(
  kind: 'assignment' | 'cover' | 'ctcover',
  data: AssignmentCoverData | CoverPageData | CtCoverData
): Promise<Blob> {
  const spec =
    kind === 'cover'
      ? buildLabCoverSpec(data as CoverPageData)
      : kind === 'ctcover'
      ? buildCtCoverSpec(data as CtCoverData)
      : buildAssignmentSpec(data as AssignmentCoverData);
  const pdf = await buildVectorCoverPdf(spec);
  return pdf.output('blob');
}

export function printCoverPage(): void {
  try {
    window.print();
  } catch (e) {
    console.warn('Direct window.print() failed:', e);
  }
}

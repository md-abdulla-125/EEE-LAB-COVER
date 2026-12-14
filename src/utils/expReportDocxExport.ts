import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  ImageRun,
  Packer,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from 'docx';
import { PDFDocument } from 'pdf-lib';
import { ExperimentTable, ReadyMadeExperiment } from '../data/readyMadeExperiments';
import { bytesToPdfBlob, downloadBlob } from './downloadHelper';

async function canvasToPngBytes(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
): Promise<Uint8Array | null> {
  if (typeof document === 'undefined') return null;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);
    draw(ctx, width, height);

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) return null;
    const buffer = await blob.arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

async function generateChartImageForExp(expNo: string): Promise<{ bytes: Uint8Array; width: number; height: number } | null> {
  if (expNo === '02') {
    const bytes = await canvasToPngBytes(720, 420, (ctx, w, h) => {
      const pad = { l: 68, r: 28, t: 44, b: 56 };
      const pw = w - pad.l - pad.r;
      const ph = h - pad.t - pad.b;

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('I - ΔV Characteristics of R1 and R2', w / 2, 24);

      // Grid
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      for (let x = 0; x <= 10; x += 2) {
        const px = pad.l + (x / 10) * pw;
        ctx.beginPath();
        ctx.moveTo(px, pad.t);
        ctx.lineTo(px, pad.t + ph);
        ctx.stroke();
        ctx.fillStyle = '#475569';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(String(x), px, pad.t + ph + 18);
      }
      for (let y = 0; y <= 10; y += 2) {
        const py = pad.t + ph - (y / 10.5) * ph;
        ctx.beginPath();
        ctx.moveTo(pad.l, py);
        ctx.lineTo(pad.l + pw, py);
        ctx.stroke();
        ctx.fillStyle = '#475569';
        ctx.font = '12px Arial';
        ctx.textAlign = 'right';
        ctx.fillText(String(y), pad.l - 10, py + 4);
      }

      // Axes
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(pad.l, pad.t, pw, ph);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('ΔV (Volts)', pad.l + pw / 2, h - 12);
      ctx.save();
      ctx.translate(20, pad.t + ph / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('I (mA)', 0, 0);
      ctx.restore();

      const r1Pts: [number, number][] = [
        [0.99, 0.99], [1.99, 1.99], [3.0, 2.99], [3.99, 3.97], [4.99, 4.96],
        [5.99, 5.97], [6.98, 6.96], [7.98, 7.97], [8.98, 8.96], [9.98, 9.96],
      ];
      const r2Pts: [number, number][] = [
        [1, 0.46], [2, 0.92], [3, 1.38], [4, 1.84], [5, 2.30],
        [6, 2.76], [7, 3.22], [8, 3.69], [9, 4.15], [10, 4.61],
      ];

      const drawSeries = (pts: [number, number][], color: string, square: boolean) => {
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        pts.forEach(([vx, iy], idx) => {
          const px = pad.l + (vx / 10.5) * pw;
          const py = pad.t + ph - (iy / 10.5) * ph;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        pts.forEach(([vx, iy]) => {
          const px = pad.l + (vx / 10.5) * pw;
          const py = pad.t + ph - (iy / 10.5) * ph;
          ctx.beginPath();
          if (square) ctx.fillRect(px - 3.5, py - 3.5, 7, 7);
          else {
            ctx.arc(px, py, 4, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      };

      drawSeries(r1Pts, '#1D4ED8', false);
      drawSeries(r2Pts, '#B91C1C', true);

      // Legend
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#CBD5E1';
      ctx.fillRect(pad.l + 14, pad.t + 12, 160, 46);
      ctx.strokeRect(pad.l + 14, pad.t + 12, 160, 46);
      ctx.fillStyle = '#1D4ED8';
      ctx.beginPath();
      ctx.arc(pad.l + 28, pad.t + 27, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.font = '12px Arial';
      ctx.textAlign = 'left';
      ctx.fillText('R1 (0.985 kΩ)', pad.l + 40, pad.t + 31);
      ctx.fillStyle = '#B91C1C';
      ctx.fillRect(pad.l + 24.5, pad.t + 41.5, 7, 7);
      ctx.fillStyle = '#0F172A';
      ctx.fillText('R2 (2.15 kΩ)', pad.l + 40, pad.t + 49);
    });
    return bytes ? { bytes, width: 470, height: 274 } : null;
  }

  if (expNo === '07') {
    const bytes = await canvasToPngBytes(720, 420, (ctx, w, h) => {
      const pad = { l: 68, r: 28, t: 44, b: 56 };
      const pw = w - pad.l - pad.r;
      const ph = h - pad.t - pad.b;

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Load Power PL vs Load Resistance RL', w / 2, 24);

      const minY = 4;
      const maxY = 12.5;
      const maxX = 1100;

      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      for (let x = 0; x <= 1100; x += 100) {
        const px = pad.l + (x / maxX) * pw;
        ctx.beginPath();
        ctx.moveTo(px, pad.t);
        ctx.lineTo(px, pad.t + ph);
        ctx.stroke();
        ctx.fillStyle = '#475569';
        ctx.font = '11px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(String(x), px, pad.t + ph + 18);
      }
      for (let y = 4; y <= 12; y += 1) {
        const py = pad.t + ph - ((y - minY) / (maxY - minY)) * ph;
        ctx.beginPath();
        ctx.moveTo(pad.l, py);
        ctx.lineTo(pad.l + pw, py);
        ctx.stroke();
        ctx.fillStyle = '#475569';
        ctx.font = '11px Arial';
        ctx.textAlign = 'right';
        ctx.fillText(String(y), pad.l - 10, py + 4);
      }

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(pad.l, pad.t, pw, ph);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Load resistance, RL (Ω)', pad.l + pw / 2, h - 12);
      ctx.save();
      ctx.translate(20, pad.t + ph / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('Load power, PL (mW)', 0, 0);
      ctx.restore();

      const pts: [number, number][] = [
        [100, 5.87], [200, 8.80], [300, 10.27], [400, 10.95], [546, 11.22],
        [700, 11.05], [800, 10.82], [900, 10.55], [1000, 10.25],
      ];

      // Peak dashed line
      const peakX = pad.l + (546 / maxX) * pw;
      const peakY = pad.t + ph - ((11.22 - minY) / (maxY - minY)) * ph;
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = '#DC2626';
      ctx.beginPath();
      ctx.moveTo(peakX, pad.t);
      ctx.lineTo(peakX, pad.t + ph);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      pts.forEach(([rl, pl], idx) => {
        const px = pad.l + (rl / maxX) * pw;
        const py = pad.t + ph - ((pl - minY) / (maxY - minY)) * ph;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      pts.forEach(([rl, pl]) => {
        const px = pad.l + (rl / maxX) * pw;
        const py = pad.t + ph - ((pl - minY) / (maxY - minY)) * ph;
        ctx.fillStyle = rl === 546 ? '#DC2626' : '#1D4ED8';
        ctx.beginPath();
        ctx.arc(px, py, rl === 546 ? 5.5 : 4, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = '#DC2626';
      ctx.font = 'bold 12px Arial';
      ctx.textAlign = 'left';
      ctx.fillText('PLmax = 11.22 mW at RL = Rth = 546 Ω', peakX + 12, peakY + 46);
    });
    return bytes ? { bytes, width: 470, height: 274 } : null;
  }

  if (expNo === '09') {
    const bytes = await canvasToPngBytes(720, 400, (ctx, w, h) => {
      const pad = { l: 64, r: 28, t: 44, b: 54 };
      const pw = w - pad.l - pad.r;
      const ph = h - pad.t - pad.b;

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Forward Characteristics of IN4007 Diode', w / 2, 24);

      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      for (let v = 0; v <= 0.8; v += 0.1) {
        const px = pad.l + (v / 0.8) * pw;
        ctx.beginPath();
        ctx.moveTo(px, pad.t);
        ctx.lineTo(px, pad.t + ph);
        ctx.stroke();
        ctx.fillStyle = '#475569';
        ctx.font = '11px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(v.toFixed(1), px, pad.t + ph + 18);
      }
      for (let i = 0; i <= 16; i += 2) {
        const py = pad.t + ph - (i / 16) * ph;
        ctx.beginPath();
        ctx.moveTo(pad.l, py);
        ctx.lineTo(pad.l + pw, py);
        ctx.stroke();
        ctx.fillStyle = '#475569';
        ctx.font = '11px Arial';
        ctx.textAlign = 'right';
        ctx.fillText(String(i), pad.l - 10, py + 4);
      }

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(pad.l, pad.t, pw, ph);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Diode voltage VD (V)', pad.l + pw / 2, h - 12);
      ctx.save();
      ctx.translate(20, pad.t + ph / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('Diode current ID (mA)', 0, 0);
      ctx.restore();

      const pts: [number, number][] = [
        [0.10, 0], [0.20, 0], [0.30, 0], [0.38, 0.02], [0.43, 0.071],
        [0.46, 0.132], [0.49, 0.204], [0.51, 0.295], [0.52, 0.377],
        [0.53, 0.468], [0.59, 1.426], [0.66, 4.420], [0.70, 9.460], [0.71, 14.603],
      ];

      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      pts.forEach(([vd, id], idx) => {
        const px = pad.l + (vd / 0.8) * pw;
        const py = pad.t + ph - (id / 16) * ph;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      pts.forEach(([vd, id]) => {
        const px = pad.l + (vd / 0.8) * pw;
        const py = pad.t + ph - (id / 16) * ph;
        ctx.fillStyle = '#1D4ED8';
        ctx.beginPath();
        ctx.arc(px, py, 3.8, 0, Math.PI * 2);
        ctx.fill();
      });

      const kneeX = pad.l + (0.7 / 0.8) * pw;
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#64748B';
      ctx.beginPath();
      ctx.moveTo(kneeX, pad.t);
      ctx.lineTo(kneeX, pad.t + ph);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#334155';
      ctx.font = 'italic 12px Arial';
      ctx.textAlign = 'right';
      ctx.fillText('Cut-in voltage ≈ 0.7 V', kneeX - 10, pad.t + 36);
    });
    return bytes ? { bytes, width: 470, height: 261 } : null;
  }

  if (expNo === '10') {
    const bytes = await canvasToPngBytes(720, 380, (ctx, w, h) => {
      const pad = { l: 70, r: 30, t: 48, b: 64 };
      const pw = w - pad.l - pad.r;
      const ph = h - pad.t - pad.b;

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Peak-to-Peak Ripple Voltage: Half Wave vs Full Wave', w / 2, 26);

      const groups = [
        { label: 'Without Capacitor', hw: 3.4, fw: 2.8 },
        { label: 'With 1 µF', hw: 1.3, fw: 0.5 },
        { label: 'With 10 µF', hw: 0.2, fw: 0.1 },
      ];

      ctx.strokeStyle = '#E2E8F0';
      for (let v = 0; v <= 3.5; v += 0.5) {
        const py = pad.t + ph - (v / 3.8) * ph;
        ctx.beginPath();
        ctx.moveTo(pad.l, py);
        ctx.lineTo(pad.l + pw, py);
        ctx.stroke();
        ctx.fillStyle = '#475569';
        ctx.font = '11px Arial';
        ctx.textAlign = 'right';
        ctx.fillText(v.toFixed(1), pad.l - 10, py + 4);
      }

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(pad.l, pad.t, pw, ph);

      const groupW = pw / groups.length;
      const barW = 54;
      groups.forEach((g, idx) => {
        const cx = pad.l + idx * groupW + groupW / 2;
        const hwH = (g.hw / 3.8) * ph;
        const fwH = (g.fw / 3.8) * ph;

        ctx.fillStyle = '#B91C1C';
        ctx.fillRect(cx - barW - 4, pad.t + ph - hwH, barW, hwH);
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`${g.hw} V`, cx - barW / 2 - 4, pad.t + ph - hwH - 6);

        ctx.fillStyle = '#1E3A8A';
        ctx.fillRect(cx + 4, pad.t + ph - fwH, barW, fwH);
        ctx.fillStyle = '#0F172A';
        ctx.fillText(`${g.fw} V`, cx + barW / 2 + 4, pad.t + ph - fwH - 6);

        ctx.fillStyle = '#334155';
        ctx.font = '12px Arial';
        ctx.fillText(g.label, cx, pad.t + ph + 22);
      });

      ctx.save();
      ctx.translate(20, pad.t + ph / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Ripple Voltage, Vr (V)', 0, 0);
      ctx.restore();

      // Legend
      ctx.fillStyle = '#B91C1C';
      ctx.fillRect(w - 170, pad.t + 10, 14, 14);
      ctx.fillStyle = '#0F172A';
      ctx.font = '12px Arial';
      ctx.textAlign = 'left';
      ctx.fillText('Half wave', w - 150, pad.t + 22);
      ctx.fillStyle = '#1E3A8A';
      ctx.fillRect(w - 170, pad.t + 32, 14, 14);
      ctx.fillStyle = '#0F172A';
      ctx.fillText('Full wave', w - 150, pad.t + 44);
    });
    return bytes ? { bytes, width: 470, height: 248 } : null;
  }

  return null;
}

function buildDocxTable(table: ExperimentTable): Paragraph[] | (Paragraph | Table)[] {
  const border = { style: BorderStyle.SINGLE, size: 6, color: '475569' };
  const borders = {
    top: border,
    bottom: border,
    left: border,
    right: border,
    insideHorizontal: border,
    insideVertical: border,
  };

  const colCount = table.headers.length;
  const colWidthPct = Math.floor(100 / Math.max(1, colCount));

  const headerRow = new TableRow({
    tableHeader: true,
    children: table.headers.map(
      (header) =>
        new TableCell({
          width: { size: colWidthPct, type: WidthType.PERCENTAGE },
          verticalAlign: VerticalAlign.CENTER,
          shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'D9E2F3' },
          margins: { top: 80, bottom: 80, left: 90, right: 90 },
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 20, after: 20 },
              children: [
                new TextRun({
                  text: header,
                  bold: true,
                  size: 19,
                  font: 'Times New Roman',
                  color: '0F172A',
                }),
              ],
            }),
          ],
        })
    ),
  });

  const dataRows = table.rows.map((row, rowIdx) => {
    const isHighlighted = table.highlightRowIndex === rowIdx;
    return new TableRow({
      children: row.map(
        (cell, cellIdx) =>
          new TableCell({
            width: { size: colWidthPct, type: WidthType.PERCENTAGE },
            verticalAlign: VerticalAlign.CENTER,
            shading: isHighlighted
              ? { type: ShadingType.CLEAR, color: 'auto', fill: 'FEF3C7' }
              : undefined,
            margins: { top: 65, bottom: 65, left: 90, right: 90 },
            children: [
              new Paragraph({
                alignment: cellIdx === 0 && isNaN(Number(cell)) ? AlignmentType.LEFT : AlignmentType.CENTER,
                spacing: { before: 15, after: 15 },
                children: [
                  new TextRun({
                    text: cell,
                    bold: isHighlighted || cellIdx === 0,
                    size: 19,
                    font: 'Times New Roman',
                    color: '111827',
                  }),
                ],
              }),
            ],
          })
      ),
    });
  });

  const elements: (Paragraph | Table)[] = [];
  if (table.caption) {
    elements.push(
      new Paragraph({
        spacing: { before: 120, after: 60 },
        children: [
          new TextRun({
            text: table.caption,
            bold: true,
            size: 21,
            font: 'Times New Roman',
            color: '1E3A5F',
          }),
        ],
      })
    );
  }
  elements.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders,
      rows: [headerRow, ...dataRows],
    })
  );
  elements.push(
    new Paragraph({
      spacing: { before: 0, after: 90 },
      children: [],
    })
  );

  return elements;
}

export async function buildExperimentDocxBlob(exp: ReadyMadeExperiment): Promise<Blob> {
  const children: (Paragraph | Table)[] = [
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      spacing: { before: 0, after: 100 },
      children: [
        new TextRun({
          text: `${exp.courseCode} • Experiment ${exp.expNo}`,
          bold: true,
          size: 18,
          font: 'Times New Roman',
          color: '64748B',
        }),
      ],
    }),
  ];

  const chartImage = await generateChartImageForExp(exp.expNo);
  let graphInserted = false;

  for (const block of exp.blocks) {
    if (block.type === 'heading') {
      children.push(
        new Paragraph({
          spacing: { before: 200, after: 80 },
          border: {
            bottom: { style: BorderStyle.SINGLE, size: 8, color: '1E3A5F', space: 4 },
          },
          children: [
            new TextRun({
              text: block.text,
              bold: true,
              size: 24,
              font: 'Times New Roman',
              color: '1E3A5F',
            }),
          ],
        })
      );
    } else if (block.type === 'subheading') {
      children.push(
        new Paragraph({
          spacing: { before: 140, after: 50 },
          children: [
            new TextRun({
              text: block.text,
              bold: true,
              size: 22,
              font: 'Times New Roman',
              color: '0F172A',
            }),
          ],
        })
      );
    } else if (block.type === 'paragraph') {
      children.push(
        new Paragraph({
          spacing: { before: 40, after: 80 },
          children: [
            new TextRun({
              text: block.text,
              bold: block.bold,
              italics: block.italic,
              size: 22,
              font: 'Times New Roman',
              color: '111827',
            }),
          ],
        })
      );
    } else if (block.type === 'formula') {
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 80, after: 90 },
          shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F8FAFC' },
          children: [
            new TextRun({
              text: block.text,
              bold: true,
              size: 21,
              font: 'Times New Roman',
              color: '0F172A',
            }),
          ],
        })
      );
    } else if (block.type === 'bullets') {
      for (const item of block.items) {
        children.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { before: 25, after: 45 },
            children: [
              new TextRun({
                text: item,
                size: 21,
                font: 'Times New Roman',
                color: '111827',
              }),
            ],
          })
        );
      }
    } else if (block.type === 'numbered') {
      block.items.forEach((item, idx) => {
        children.push(
          new Paragraph({
            indent: { left: 360 },
            spacing: { before: 30, after: 50 },
            children: [
              new TextRun({
                text: `${idx + 1}. ${item}`,
                size: 21,
                font: 'Times New Roman',
                color: '111827',
              }),
            ],
          })
        );
      });
    } else if (block.type === 'table') {
      children.push(...buildDocxTable(block.table));
    } else if (block.type === 'figureNote') {
      if (chartImage && !graphInserted && /graph|characteristic|load power|waveform/i.test(block.label + block.description)) {
        graphInserted = true;
        children.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 100, after: 60 },
            children: [
              new ImageRun({
                data: chartImage.bytes,
                transformation: {
                  width: chartImage.width,
                  height: chartImage.height,
                },
                type: 'png',
              }),
            ],
          })
        );
      }
      children.push(
        new Paragraph({
          spacing: { before: 60, after: 90 },
          shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'FFFBEB' },
          children: [
            new TextRun({
              text: `${block.label}: `,
              bold: true,
              italics: true,
              size: 20,
              font: 'Times New Roman',
              color: '1E293B',
            }),
            new TextRun({
              text: block.description,
              italics: true,
              size: 20,
              font: 'Times New Roman',
              color: '334155',
            }),
          ],
        })
      );
    }
  }

  const doc = new Document({
    creator: 'UNIFILES - University of Asia Pacific',
    title: `${exp.courseCode} Exp ${exp.expNo} - ${exp.title}`,
    description: exp.summary,
    styles: {
      default: {
        document: {
          run: {
            font: 'Times New Roman',
            color: '111827',
            size: 22,
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: {
              width: 11906,
              height: 16838,
            },
            margin: {
              top: 1080,
              bottom: 1080,
              left: 1150,
              right: 1150,
            },
          },
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    font: 'Times New Roman',
                    size: 19,
                    color: '475569',
                  }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });

  return Packer.toBlob(doc);
}

export async function exportReadyMadeDocx(exp: ReadyMadeExperiment): Promise<void> {
  const blob = await buildExperimentDocxBlob(exp);
  downloadBlob(blob, exp.docxFileName);
}

export async function downloadReadyMadePdf(exp: ReadyMadeExperiment): Promise<void> {
  const response = await fetch(exp.pdfUrl);
  if (!response.ok) {
    throw new Error(`Failed to fetch experiment PDF (${response.status})`);
  }
  const blob = await response.blob();
  const pdfBlob = new Blob([blob], { type: 'application/pdf' });
  downloadBlob(pdfBlob, exp.pdfFileName);
}

export async function combineCoverAndReadyMadePdf(
  coverBlob: Blob,
  exp: ReadyMadeExperiment
): Promise<void> {
  const response = await fetch(exp.pdfUrl);
  if (!response.ok) {
    throw new Error(`Failed to fetch experiment PDF (${response.status})`);
  }

  const [coverBuffer, expBuffer] = await Promise.all([
    coverBlob.arrayBuffer(),
    response.arrayBuffer(),
  ]);

  const mergedPdf = await PDFDocument.create();
  const coverPdf = await PDFDocument.load(coverBuffer, { ignoreEncryption: true });
  const expPdf = await PDFDocument.load(expBuffer, { ignoreEncryption: true });

  const coverPages = await mergedPdf.copyPages(coverPdf, coverPdf.getPageIndices());
  coverPages.forEach((p) => mergedPdf.addPage(p));

  const expPages = await mergedPdf.copyPages(expPdf, expPdf.getPageIndices());
  expPages.forEach((p) => mergedPdf.addPage(p));

  const bytes = await mergedPdf.save();
  const outBlob = bytesToPdfBlob(bytes);
  downloadBlob(outBlob, `EEE102_Exp${exp.expNo}_With_Cover.pdf`);
}

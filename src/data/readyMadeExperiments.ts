export interface ExperimentTable {
  caption?: string;
  headers: string[];
  rows: string[][];
  highlightRowIndex?: number;
}

export type ExperimentBlock =
  | { type: 'heading'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'paragraph'; text: string; italic?: boolean; bold?: boolean }
  | { type: 'formula'; text: string }
  | { type: 'bullets'; items: string[] }
  | { type: 'numbered'; items: string[] }
  | { type: 'table'; table: ExperimentTable }
  | { type: 'figureNote'; label: string; description: string };

export interface ReadyMadeExperiment {
  expNo: string;
  title: string;
  shortTitle: string;
  courseCode: string;
  pages: number;
  pdfUrl: string;
  pdfFileName: string;
  docxFileName: string;
  tags: string[];
  summary: string;
  blocks: ExperimentBlock[];
}

export const READY_MADE_EXPERIMENTS: ReadyMadeExperiment[] = [
  {
    expNo: '02',
    title: "Verification of Ohm's Law",
    shortTitle: "Ohm's Law",
    courseCode: 'EEE 102',
    pages: 5,
    pdfUrl: '/assets/aistudio/Exp-02._f2150949.pdf',
    pdfFileName: 'EEE102_Exp02_Verification_of_Ohms_Law.pdf',
    docxFileName: 'EEE102_Exp02_Verification_of_Ohms_Law.docx',
    tags: ['DC Circuits', 'R1 = 0.985 kΩ', 'R2 = 2.15 kΩ', 'I-ΔV Graph'],
    summary: 'Verifies ΔV = IR using 1 kΩ and 2.2 kΩ resistors across 1 V–10 V DC supply with I vs ΔV plot.',
    blocks: [
      { type: 'heading', text: '1. EXP NAME / TITLE' },
      { type: 'paragraph', text: "Verification of Ohm's Law", bold: true },

      { type: 'heading', text: '2. OBJECTIVE' },
      {
        type: 'bullets',
        items: [
          "To verify the Ohm's Law.",
          "To understand the significance of Ohm's Law.",
        ],
      },

      { type: 'heading', text: '3. EQUIPMENT' },
      {
        type: 'table',
        table: {
          headers: ['Item', 'Quantity'],
          rows: [
            ['Trainer Board', '1 unit'],
            ['DC Voltage Supply', '1 unit'],
            ['Resistors (1 kΩ and 2.2 kΩ)', '1 piece each'],
            ['Multi-meter', '1 unit'],
            ['Chords and wire', 'as required'],
          ],
        },
      },

      { type: 'heading', text: '4. CIRCUIT DIAGRAM' },
      {
        type: 'figureNote',
        label: 'Figure 02',
        description:
          'Circuits for verification of Ohm\'s Law — (a) Usage of Voltmeter in parallel across R1 to measure "ΔV". (b) Usage of Ammeter in series with R1 to measure "I".',
      },

      { type: 'heading', text: '5. DATA SHEET' },
      {
        type: 'paragraph',
        text: 'Measured value of R1 (by color code & digital multi-meter, Ohmmeter mode): 0.985 kΩ',
        bold: true,
      },
      {
        type: 'table',
        table: {
          headers: ['Sl. No.', 'V Supply (Volts)', 'R (kΩ) R1=0.985', 'ΔV (Volts)', 'I (mA)', 'ΔV/I (kΩ)'],
          rows: [
            ['1', '1', '0.985', '0.99', '0.99', '1.00'],
            ['2', '2', '', '1.99', '1.99', '1.00'],
            ['3', '3', '', '3.00', '2.99', '1.003'],
            ['4', '4', '', '3.99', '3.97', '1.005'],
            ['5', '5', '', '4.99', '4.96', '1.006'],
            ['6', '6', '', '5.99', '5.97', '1.003'],
            ['7', '7', '', '6.98', '6.96', '1.003'],
            ['8', '8', '', '7.98', '7.97', '1.001'],
            ['9', '9', '', '8.98', '8.96', '1.002'],
            ['10', '10', '', '9.98', '9.96', '1.002'],
          ],
        },
      },
      {
        type: 'paragraph',
        text: 'Measured value of R2 (by color code & digital multi-meter, Ohmmeter mode): 2.15 kΩ',
        bold: true,
      },
      {
        type: 'table',
        table: {
          headers: ['Sl. No.', 'V Supply (Volts)', 'R (kΩ) R2=2.15', 'ΔV (Volts)', 'I (mA)', 'ΔV/I (kΩ)'],
          rows: [
            ['1', '1', '2.15', '1.00', '0.46', '2.174'],
            ['2', '2', '', '2.00', '0.92', '2.174'],
            ['3', '3', '', '3.00', '1.38', '2.174'],
            ['4', '4', '', '4.00', '1.84', '2.174'],
            ['5', '5', '', '5.00', '2.30', '2.174'],
            ['6', '6', '', '6.00', '2.76', '2.174'],
            ['7', '7', '', '7.00', '3.22', '2.174'],
            ['8', '8', '', '8.00', '3.69', '2.168'],
            ['9', '9', '', '9.00', '4.15', '2.169'],
            ['10', '10', '', '10.00', '4.61', '2.169'],
          ],
        },
      },
      {
        type: 'paragraph',
        text: "Observation: In both tables the ratio ΔV/I remains almost constant across all ten readings (≈1.00–1.006 kΩ for R1 and ≈2.168–2.174 kΩ for R2), and each constant is very close to the resistor's measured value. This confirms that the potential difference across a resistor is directly proportional to the current through it, i.e., Ohm's Law holds.",
      },

      { type: 'heading', text: '6. CALCULATION' },
      {
        type: 'paragraph',
        text: 'For each supply voltage, the resistance was determined from the measured ΔV and I using R = ΔV / I. Sample calculation (Sl. No. 05, R1):',
      },
      { type: 'formula', text: 'R = ΔV / I = 4.99 V / 4.96 mA = 1.006 kΩ' },
      { type: 'paragraph', text: 'Sample calculation (Sl. No. 05, R2):' },
      { type: 'formula', text: 'R = ΔV / I = 5.00 V / 2.30 mA = 2.174 kΩ' },
      { type: 'paragraph', text: 'Average resistance from all 10 readings:' },
      {
        type: 'bullets',
        items: [
          'R1 (average of ΔV/I column) = 1.0025 kΩ (measured/color-code value = 0.985 kΩ, deviation ≈ 1.8%)',
          'R2 (average of ΔV/I column) = 2.1724 kΩ (measured/color-code value = 2.15 kΩ, deviation ≈ 1.0%)',
        ],
      },
      {
        type: 'paragraph',
        text: 'Calculated current (using the measured resistance, I = Vsupply / R) compared with the ammeter reading:',
        bold: true,
      },
      {
        type: 'table',
        table: {
          caption: 'For R1 = 0.985 kΩ',
          headers: ['V Supply (V)', 'I calculated (mA)', 'I measured (mA)', '% Deviation'],
          rows: [
            ['1', '1.015', '0.99', '2.5%'],
            ['2', '2.030', '1.99', '2.0%'],
            ['3', '3.046', '2.99', '1.8%'],
            ['4', '4.061', '3.97', '2.2%'],
            ['5', '5.076', '4.96', '2.3%'],
            ['6', '6.091', '5.97', '2.0%'],
            ['7', '7.107', '6.96', '2.1%'],
            ['8', '8.122', '7.97', '1.9%'],
            ['9', '9.137', '8.96', '1.9%'],
            ['10', '10.152', '9.96', '1.9%'],
          ],
        },
      },
      {
        type: 'table',
        table: {
          caption: 'For R2 = 2.15 kΩ',
          headers: ['V Supply (V)', 'I calculated (mA)', 'I measured (mA)', '% Deviation'],
          rows: [
            ['1', '0.465', '0.46', '1.1%'],
            ['2', '0.930', '0.92', '1.1%'],
            ['3', '1.395', '1.38', '1.1%'],
            ['4', '1.860', '1.84', '1.1%'],
            ['5', '2.326', '2.30', '1.1%'],
            ['6', '2.791', '2.76', '1.1%'],
            ['7', '3.256', '3.22', '1.1%'],
            ['8', '3.721', '3.69', '0.8%'],
            ['9', '4.186', '4.15', '0.9%'],
            ['10', '4.651', '4.61', '0.9%'],
          ],
        },
      },

      { type: 'heading', text: '7. RESULT' },
      {
        type: 'bullets',
        items: [
          'Measured resistance of R1 (color code / ohmmeter) = 0.985 kΩ; average resistance obtained from ΔV/I = 1.0025 kΩ (≈1.8% deviation).',
          'Measured resistance of R2 (color code / ohmmeter) = 2.15 kΩ; average resistance obtained from ΔV/I = 2.1724 kΩ (≈1.0% deviation).',
          'For both resistors, the ΔV/I ratio stayed nearly constant over the 1 V–10 V supply range, and the calculated currents (I = V/R) closely matched the measured currents (within ~1–2.5%).',
          "Ohm's Law (ΔV ∝ I, i.e., ΔV = IR) is verified within experimental error.",
        ],
      },

      { type: 'heading', text: '8. GRAPH' },
      {
        type: 'figureNote',
        label: 'Figure: I vs. ΔV characteristics of R1 and R2',
        description:
          'Plot of I (mA) against ΔV (Volts) from 1 V to 10 V. Both plots form straight lines through the origin, with R1 (0.985 kΩ) having the steeper slope (1/R1) compared to R2 (2.15 kΩ).',
      },

      { type: 'heading', text: '9. REPORT' },
      { type: 'paragraph', text: 'The tabulated data for both R1 and R2 is attached above in the Data Sheet section.' },
      {
        type: 'paragraph',
        text: "As shown in the Calculation section, the calculated currents (I = Vsupply / R, using the measured resistance) were very close to the currents actually measured by the ammeter — within about 1.9–2.5% for R1 and about 0.8–1.1% for R2. The small, consistent deviation (measured current slightly lower than calculated) can be attributed to the tolerance of the resistors, the internal resistance/loading effect of the multi-meter, contact and lead resistance, and the least-count/reading error of the digital multi-meter. The close agreement confirms that the circuit behaves according to Ohm's Law and that the resistors' actual values are close to their nominal/color-coded values.",
      },
      {
        type: 'paragraph',
        text: "The I–ΔV graph for both resistors is a straight line passing (almost) through the origin, confirming the linear, proportional relationship predicted by Ohm's Law. Since I = ΔV/R, the slope of the I vs. ΔV line equals 1/R. R1 (≈0.985 kΩ) is smaller than R2 (≈2.15 kΩ), so 1/R1 is greater than 1/R2; therefore R1's line rises more steeply than R2's. Physically, a lower-resistance element allows more current to flow for the same applied voltage, so its current increases faster with voltage — i.e., a smaller resistance corresponds to a steeper I–ΔV slope.",
      },
      {
        type: 'paragraph',
        text: "This experiment provided hands-on verification of Ohm's Law. We learned how to correctly connect a voltmeter (in parallel with the resistor) and an ammeter (in series with the resistor) using a digital multi-meter, and the importance of selecting the correct meter mode and range to avoid measurement errors or damaging the instrument. By varying the supply voltage in 1 V steps and recording ΔV and I for two different resistors, we confirmed that ΔV/I remains constant for a given resistor and equals its resistance, and that this constant matches the resistor's color-coded/ohmmeter value within a small experimental error. Overall, the experiment reinforced the theoretical relationship ΔV = IR and highlighted practical sources of error such as meter tolerance, lead resistance, and reading precision.",
      },

      { type: 'heading', text: '10. DISCUSSION' },
      {
        type: 'paragraph',
        text: "The experimental results agree closely with the theoretical prediction of Ohm's Law. For both resistors R1 and R2, the ratio ΔV/I remained essentially constant across the full 1 V–10 V range of supply voltage, and these constants (≈1.00 kΩ for R1 and ≈2.17 kΩ for R2) matched the independently measured (color-code / ohmmeter) resistance values to within about 2%. The I–ΔV plots for both resistors were straight lines through the origin, and, as expected, the resistor with the smaller resistance (R1) produced the line with the greater slope, since slope = 1/R. The small deviations observed between calculated and measured currents can reasonably be attributed to the tolerance rating of the resistors (typically ±5%), the finite input/output impedance of the digital multi-meter when used as a voltmeter/ammeter, contact resistance in the connecting wires, and rounding in the multi-meter's display. Overall, the experiment successfully verified Ohm's Law and demonstrated its practical significance in predicting and analyzing the current–voltage behaviour of resistive circuit elements.",
      },
    ],
  },
  {
    expNo: '03',
    title: "Verification of Kirchhoff's Voltage Law (KVL)",
    shortTitle: 'Kirchhoff Voltage Law (KVL)',
    courseCode: 'EEE 102',
    pages: 4,
    pdfUrl: '/assets/aistudio/EXP-03._941e15b9.pdf',
    pdfFileName: 'EEE102_Exp03_Verification_of_KVL.pdf',
    docxFileName: 'EEE102_Exp03_Verification_of_KVL.docx',
    tags: ['Series Circuit', 'Voltage Divider', 'Vs = 5V, 7V, 10V'],
    summary: 'Verifies algebraic sum of series voltage drops V1 + V2 + V3 = Vs for 5 V, 7 V, and 10 V supplies.',
    blocks: [
      { type: 'heading', text: '1. Experiment Title' },
      { type: 'paragraph', text: "Verification of Kirchhoff's Voltage Law (KVL).", bold: true },

      { type: 'heading', text: '2. Objective' },
      {
        type: 'paragraph',
        text: "The objective of this experiment is to verify Kirchhoff's Voltage Law (KVL) experimentally on a simple series resistive circuit, and to confirm that the algebraic sum of the voltage drops around a closed loop equals the applied source voltage (voltage rise).",
      },

      { type: 'heading', text: '3. Equipment' },
      {
        type: 'bullets',
        items: [
          'DC Power Supply — 01 Unit',
          'Trainer Board — 01 Unit',
          'Digital Multi-meter — 01 Unit',
          'Rheostats (1 kΩ, 2.2 kΩ, 3.3 kΩ) — 01 Unit each',
          'Connecting Wires — As needed',
        ],
      },

      { type: 'heading', text: '4. Circuit Diagram' },
      {
        type: 'figureNote',
        label: 'Figure 01',
        description:
          "Circuit for Verification of Kirchhoff's Voltage Law (KVL): DC Source Vs connected in series with R1 (1 kΩ), R2 (2.2 kΩ), and R3 (3.3 kΩ) forming a closed single loop.",
      },

      { type: 'heading', text: '5. Calculation (Theoretical)' },
      {
        type: 'paragraph',
        text: 'Applying KVL around the loop of Figure 1 (with the resistors replaced by their measured values):',
      },
      { type: 'formula', text: 'Vs − IR1 − IR2 − IR3 = 0   ⟹   I = Vs / (R1 + R2 + R3) = Vs / 6.43 kΩ' },
      { type: 'subheading', text: 'Trial 1 (Vs = 5 V):' },
      {
        type: 'bullets',
        items: [
          'I = 5 / 6.43 = 0.778 mA',
          'V1 = I × R1 = 0.778 mA × 0.98 kΩ = 0.76 V',
          'V2 = I × R2 = 0.778 mA × 2.15 kΩ = 1.67 V',
          'V3 = I × R3 = 0.778 mA × 3.30 kΩ = 2.57 V',
          'V1 + V2 + V3 = 5.00 V ≈ Vs',
        ],
      },
      { type: 'subheading', text: 'Trial 2 (Vs = 7 V):' },
      {
        type: 'bullets',
        items: [
          'I = 7 / 6.43 = 1.089 mA',
          'V1 = 1.07 V, V2 = 2.34 V, V3 = 3.59 V',
          'V1 + V2 + V3 = 7.00 V ≈ Vs',
        ],
      },
      { type: 'subheading', text: 'Trial 3 (Vs = 10 V):' },
      {
        type: 'bullets',
        items: [
          'I = 10 / 6.43 = 1.555 mA',
          'V1 = 1.52 V, V2 = 3.34 V, V3 = 5.13 V',
          'V1 + V2 + V3 = 10.00 V ≈ Vs',
        ],
      },

      { type: 'heading', text: '6. Data Sheet' },
      {
        type: 'paragraph',
        text: 'The three fixed resistors were measured with the digital multimeter before assembling the circuit: R1 = 0.98 kΩ, R2 = 2.15 kΩ, R3 = 3.30 kΩ (Sum, ΣR = 6.43 kΩ).',
        bold: true,
      },
      {
        type: 'table',
        table: {
          headers: ['Observation', 'R1 (kΩ)', 'R2 (kΩ)', 'R3 (kΩ)', 'Vs (V)', 'V1 (V)', 'V2 (V)', 'V3 (V)', 'V1+V2+V3 (V)', 'I (mA)'],
          rows: [
            ['Experimental 1', '0.98', '2.15', '3.30', '5', '0.76', '1.67', '2.57', '5.00', '0.77'],
            ['Theoretical 1', '0.98', '2.15', '3.30', '5', '0.76', '1.67', '2.57', '5.00', '0.78'],
            ['Experimental 2', '0.98', '2.15', '3.30', '7', '1.09', '2.34', '3.60', '7.03', '1.08'],
            ['Theoretical 2', '0.98', '2.15', '3.30', '7', '1.07', '2.34', '3.59', '7.00', '1.09'],
            ['Experimental 3', '0.98', '2.15', '3.30', '10', '1.52', '3.34', '5.14', '10.00', '1.54'],
            ['Theoretical 3', '0.98', '2.15', '3.30', '10', '1.52', '3.34', '5.13', '10.00', '1.56'],
          ],
        },
      },

      { type: 'heading', text: '7. Result' },
      {
        type: 'paragraph',
        text: "For all three trials, the experimentally measured sum of the voltage drops (V1 + V2 + V3) was found to be equal, within a very small margin of error, to the applied source voltage Vs, and the measured branch current closely matched the theoretically calculated current. Kirchhoff's Voltage Law was thus successfully verified.",
      },

      { type: 'heading', text: '8. Report' },
      {
        type: 'subheading',
        text: '1. Compare the measured data with those calculated. Mention the possible reasons of discrepancy if any.',
      },
      {
        type: 'paragraph',
        text: 'The experimental and theoretical values were found to be very close in all three trials (e.g., for Vs = 5 V, experimental I = 0.77 mA vs. theoretical I = 0.78 mA), with differences generally under 2%. The small discrepancies that do exist can be attributed to:',
      },
      {
        type: 'bullets',
        items: [
          'Tolerance of the rheostats — actual resistance can differ slightly from the value read/set.',
          'Limited resolution and reading error of the digital multimeter (rounding to two decimal places).',
          'Loading effect of the multimeter itself — finite voltmeter internal resistance and small non-zero ammeter internal resistance.',
          'Contact resistance at the connecting wires, breadboard/trainer-board terminals, and binding posts.',
          'Minor fluctuation or drift of the DC power supply output while readings were being taken.',
        ],
      },
      { type: 'subheading', text: '2. Comment on whether the KVL is verified.' },
      {
        type: 'paragraph',
        text: "Yes. In every trial the algebraic sum of the voltage drops V1 + V2 + V3 was equal (or extremely close) to the applied source voltage Vs — 5.00 V, 7.03 V and 10.00 V measured against 5 V, 7 V and 10 V applied, respectively. Since the sum of voltage rises around the loop equals the sum of voltage drops, Kirchhoff's Voltage Law stands verified by this experiment.",
      },
      {
        type: 'subheading',
        text: '3. Prove the voltage divider rule in short (only mathematics accompanied by a typical series circuit will suffice).',
      },
      {
        type: 'paragraph',
        text: 'Consider a source Vs connected in series with resistors R1, R2 and R3, carrying a single common current I. Applying KVL around the loop:',
      },
      { type: 'formula', text: 'Vs = I R1 + I R2 + I R3 = I (R1 + R2 + R3)   ⟹   I = Vs / (R1 + R2 + R3)' },
      {
        type: 'paragraph',
        text: 'The voltage drop across any one resistor, say Rk, is Vk = I · Rk. Substituting the expression for I:',
      },
      { type: 'formula', text: 'Vk = Vs × [ Rk / (R1 + R2 + R3) ]' },
      {
        type: 'paragraph',
        text: "This is the Voltage Divider Rule: in a series circuit, the voltage drop across any resistor equals the source voltage multiplied by the ratio of that resistor's value to the total series resistance.",
      },
      {
        type: 'subheading',
        text: '4. For a typical series circuit prove that the highest potential drop appears across the resistor having the biggest resistance.',
      },
      {
        type: 'paragraph',
        text: "In a series circuit the same current I flows through every element, so from Ohm's Law the drop across each resistor is directly proportional to its resistance: V1 = I R1, V2 = I R2, V3 = I R3 (same I for all). If R3 > R2 > R1, then V3 / V1 = R3 / R1 > 1, so V3 > V1 and V3 > V2. In this experiment R3 = 3.30 kΩ is the largest resistor, and indeed V3 was the largest voltage drop in every trial (2.57 V out of 5 V, 3.60 V out of 7 V, and 5.14 V out of 10 V). Hence, in any series circuit the largest resistor always carries the largest potential drop.",
      },
      { type: 'subheading', text: '5. Discuss on what you learnt from this experiment.' },
      {
        type: 'paragraph',
        text: "This experiment provided hands-on verification of Kirchhoff's Voltage Law, confirming that the sum of voltage drops around a closed loop equals the applied source voltage, consistent with conservation of energy. It reinforced practical skills such as connecting a multimeter in voltmeter mode (parallel) versus ammeter mode (series), understanding component tolerances, and deriving the voltage divider rule.",
      },

      { type: 'heading', text: '10. Discussion' },
      {
        type: 'paragraph',
        text: 'Overall, the results obtained closely matched the theoretical predictions, and KVL was successfully verified with less than about 2% deviation between the experimental and theoretical branch currents across all three trials. This small deviation is well within the expected tolerance of the rheostats and the multimeter used, and forms the basis for more advanced circuit-analysis techniques such as mesh analysis.',
      },
    ],
  },
  {
    expNo: '04',
    title: "Verification of Kirchhoff's Current Law (KCL)",
    shortTitle: 'Kirchhoff Current Law (KCL)',
    courseCode: 'EEE 102',
    pages: 4,
    pdfUrl: '/assets/aistudio/EXP_04._44122538.pdf',
    pdfFileName: 'EEE102_Exp04_Verification_of_KCL.pdf',
    docxFileName: 'EEE102_Exp04_Verification_of_KCL.docx',
    tags: ['Parallel Branches', 'Current Divider', 'Req = 1.018 kΩ'],
    summary: 'Compares total entering current I with sum of parallel branch currents I1 + I2 + I3 at 5 V, 7 V, and 10 V.',
    blocks: [
      { type: 'heading', text: '1. EXPERIMENT TITLE' },
      { type: 'paragraph', text: "Verification of Kirchhoff's Current Law (KCL).", bold: true },

      { type: 'heading', text: '2. OBJECTIVE' },
      {
        type: 'paragraph',
        text: "The objective of this experiment is to verify Kirchhoff's Current Law (KCL) by comparing the measured current entering a node with the sum of the measured currents leaving the node.",
      },

      { type: 'heading', text: '3. EQUIPMENT' },
      {
        type: 'bullets',
        items: [
          'Trainer Board — 01 unit',
          'DC Power Supply — 01 unit',
          'Digital Multi-meter — 01 unit',
          'Resistors: 1 kΩ, 2.2 kΩ, 3.3 kΩ and 4.7 kΩ — 01 unit each',
          'Chords and wire — as required',
        ],
      },

      { type: 'heading', text: '4. CIRCUIT DIAGRAM' },
      {
        type: 'figureNote',
        label: 'Figure 1',
        description:
          "Circuit used for verification of Kirchhoff's Current Law (KCL): DC supply feeds series resistor R (0.98 kΩ) into a node splitting into three parallel branches R1 (2.15 kΩ), R2 (3.30 kΩ), and R3 (4.66 kΩ).",
      },

      { type: 'heading', text: '5. DATA SHEET' },
      { type: 'paragraph', text: 'Measured resistor values used for the calculations:' },
      {
        type: 'table',
        table: {
          headers: ['R (kΩ)', 'R1 (kΩ)', 'R2 (kΩ)', 'R3 (kΩ)'],
          rows: [['0.98', '2.15', '3.30', '4.66']],
        },
      },
      {
        type: 'table',
        table: {
          headers: ['Observation', 'Vs (V)', 'V (V)', 'I1 (mA)', 'I2 (mA)', 'I3 (mA)', 'I1+I2+I3 (mA)', 'I (mA)'],
          rows: [
            ['Experimental 1', '5', '2.54', '1.17', '0.76', '0.54', '2.47', '2.47'],
            ['Theoretical 1', '5', '2.55', '1.18', '0.77', '0.55', '2.50', '2.50'],
            ['Experimental 2', '7', '3.56', '1.64', '1.07', '0.76', '3.47', '3.45'],
            ['Theoretical 2', '7', '3.57', '1.66', '1.08', '0.77', '3.50', '3.50'],
            ['Experimental 3', '10', '5.09', '2.34', '1.51', '1.09', '4.94', '4.93'],
            ['Theoretical 3', '10', '5.09', '2.37', '1.54', '1.09', '5.01', '5.01'],
          ],
        },
      },

      { type: 'heading', text: '6. CALCULATION' },
      { type: 'paragraph', text: 'The three resistors R1, R2 and R3 are connected in parallel. Their equivalent resistance is:' },
      {
        type: 'formula',
        text: '1/Req = 1/R1 + 1/R2 + 1/R3 = 1/2.15 + 1/3.30 + 1/4.66 = 0.9827 (1/kΩ)   ⟹   Req = 1.0176 kΩ ≈ 1.018 kΩ',
      },
      { type: 'paragraph', text: 'Total current: I = Vs / (R + Req), Parallel voltage: V = I × Req, Branch currents: I1 = V/R1, I2 = V/R2, I3 = V/R3.' },
      {
        type: 'table',
        table: {
          headers: ['Vs (V)', 'I (mA)', 'V (V)', 'I1 (mA)', 'I2 (mA)', 'I3 (mA)', 'ΣIbranch (mA)'],
          rows: [
            ['5', '2.503', '2.547', '1.185', '0.772', '0.547', '2.503'],
            ['7', '3.504', '3.566', '1.659', '1.081', '0.765', '3.504'],
            ['10', '5.006', '5.094', '2.369', '1.544', '1.093', '5.006'],
          ],
        },
      },
      {
        type: 'paragraph',
        text: 'Sample calculation for Vs = 5 V: I = 5 / (0.98 + 1.0176) = 2.503 mA; V = 2.503 × 1.0176 = 2.547 V; I1 = 2.547 / 2.15 = 1.185 mA; I2 = 2.547 / 3.30 = 0.772 mA; I3 = 2.547 / 4.66 = 0.547 mA; I1 + I2 + I3 = 2.503 mA ≈ I = 2.503 mA.',
      },

      { type: 'heading', text: '7. RESULT' },
      {
        type: 'paragraph',
        text: "For all three supply-voltage settings, the sum of the branch currents (I1 + I2 + I3) is approximately equal to the total current I entering the junction. Hence, Kirchhoff's Current Law is verified experimentally within the small measurement discrepancies.",
      },

      { type: 'heading', text: '8. REPORT' },
      { type: 'subheading', text: '1. Comparison of measured and calculated data:' },
      {
        type: 'table',
        table: {
          headers: ['Vs (V)', 'Experimental I (mA)', 'Theoretical I (mA)', 'Experimental ΣI (mA)', 'Theoretical ΣI (mA)'],
          rows: [
            ['5', '2.470', '2.503', '2.470', '2.503'],
            ['7', '3.450', '3.504', '3.470', '3.504'],
            ['10', '4.930', '5.006', '4.940', '5.006'],
          ],
        },
      },
      {
        type: 'paragraph',
        text: 'The experimental and theoretical values are close. The differences are small and can reasonably arise from resistor tolerances, digital multimeter accuracy/resolution, contact resistance, lead resistance, and small fluctuations in the power supply.',
      },
      { type: 'subheading', text: '2. Comment on whether KCL is verified:' },
      {
        type: 'paragraph',
        text: 'Yes. KCL is verified because the measured net current entering the node is approximately equal to the measured net current leaving the node. For the three observations, the differences between I and (I1 + I2 + I3) are 0.00 mA, 0.02 mA and 0.01 mA respectively.',
      },
      { type: 'subheading', text: '3. Necessity of the series resistor R:' },
      {
        type: 'paragraph',
        text: 'The series resistor R limits the total current drawn from the DC supply. It helps protect the circuit components and measuring instrument from excessive current and provides a controlled operating condition for the experiment.',
      },
      { type: 'subheading', text: '4. Proof that the highest current flows through the smallest resistor in a parallel circuit:' },
      {
        type: 'paragraph',
        text: "In a parallel circuit, the voltage V across each branch is the same. By Ohm's law, Ii = V/Ri. Therefore, current is inversely proportional to resistance. If R1 < R2, then V/R1 > V/R2, so I1 > I2. Hence, the branch having the smallest resistance carries the highest current.",
      },
      { type: 'subheading', text: '5. Current Divider Rule (short proof):' },
      {
        type: 'paragraph',
        text: 'For two parallel resistors R1 and R2 carrying total current I, the same voltage V appears across both resistors. Thus I1 = V/R1 and I2 = V/R2. Since I = I1 + I2 = V(1/R1 + 1/R2), we obtain: I1 = I × R2/(R1 + R2) and I2 = I × R1/(R1 + R2). For multiple parallel branches, Ii = I × (1/Ri) / Σ(1/Rj).',
      },
      { type: 'subheading', text: '6. What was learned from the experiment:' },
      {
        type: 'paragraph',
        text: "This experiment demonstrated the practical verification of Kirchhoff's Current Law and its connection with conservation of electric charge. It also provided practice in measuring voltage and current with a digital multimeter, calculating equivalent resistance for parallel networks, applying Ohm's law, and comparing theoretical calculations with experimental measurements.",
      },

      { type: 'heading', text: '9. DISCUSSION' },
      {
        type: 'paragraph',
        text: 'The experimental observations support KCL at the junction. The current entering the node was nearly equal to the sum of the currents through R1, R2 and R3 for all three supply settings. The theoretical calculations based on the measured resistor values also show the same relationship exactly, since the branch currents are determined from the same node voltage. Small discrepancies between measured and calculated values are expected because practical resistors have tolerances and measuring instruments and connecting wires introduce non-ideal effects.',
      },
    ],
  },
  {
    expNo: '05',
    title: 'Verification of Superposition Theorem',
    shortTitle: 'Superposition Theorem',
    courseCode: 'EEE 102',
    pages: 4,
    pdfUrl: '/assets/aistudio/EXP-05._643a561f.pdf',
    pdfFileName: 'EEE102_Exp05_Superposition_Theorem.pdf',
    docxFileName: 'EEE102_Exp05_Superposition_Theorem.docx',
    tags: ['Dual Sources', 'E1 = 5 V, E2 = 10 V', 'Linearity vs Power'],
    summary: 'Verifies voltage and current superposition (and non-superposition of power) with E1 = 5 V and E2 = 10 V.',
    blocks: [
      { type: 'heading', text: '1. Experiment Name' },
      { type: 'paragraph', text: 'Verification of Superposition Theorem', bold: true },

      { type: 'heading', text: '2. Objective' },
      {
        type: 'paragraph',
        text: 'The aim of this experiment is to check whether the Superposition Theorem is true for a simple DC circuit that has two voltage sources and three resistors. In easy words, the Superposition Theorem says: if a circuit has more than one power source, the voltage or current at any point can be found by turning on one source at a time (and turning off the others) and then adding up all the results. This theorem only works for voltage and current, not for power, because power depends on the square of voltage or current.',
      },

      { type: 'heading', text: '3. Equipment' },
      {
        type: 'bullets',
        items: [
          'Trainer Board — 1 unit',
          'DC Power Supply — 1 unit',
          'Digital Multimeter — 1 unit',
          'Resistors: 1 kΩ, 2.2 kΩ, 3.3 kΩ — 1 unit each',
          'Connecting wires and chords — as required',
        ],
      },

      { type: 'heading', text: '4. Circuit Diagram' },
      {
        type: 'paragraph',
        text: 'Three circuits were used in this experiment. The first one has both sources E1 and E2 turned on. In the second one, only E1 is on and E2 is replaced by a short circuit (since E2 is an ideal voltage source, turning it off means replacing it with a wire). In the third one, only E2 is on and E1 is replaced by a short circuit in the same way.',
      },
      {
        type: 'figureNote',
        label: 'Figures 02, 03 & 04',
        description:
          'Figure 02 (both sources E1 = 5 V and E2 = 10 V active across R1 = 2.2 kΩ, R2 = 3.3 kΩ, R3 = 1 kΩ), Figure 03 (only E1 active), Figure 04 (only E2 active).',
      },

      { type: 'heading', text: '5. Data Sheet' },
      {
        type: 'paragraph',
        text: 'R1 = 2.15 kΩ, R2 = 3.34 kΩ, R3 = 0.98 kΩ (measured values, used in all four tables). E1 = 5 V, E2 = 10 V.',
        bold: true,
      },
      {
        type: 'table',
        table: {
          caption: 'Table 1: Both E1 and E2 Active (Figure 02)',
          headers: ['Observation', 'R1 (kΩ)', 'R2 (kΩ)', 'R3 (kΩ)', 'Vab(E1&E2) (V)', 'I(E1&E2) (mA)', 'P(E1&E2) (mW)'],
          rows: [
            ['Experimental', '2.15', '3.34', '0.98', '2.99', '3.01', '8.99'],
            ['Theoretical', '2.15', '3.34', '0.98', '2.98', '3.04', '9.06'],
          ],
        },
      },
      {
        type: 'table',
        table: {
          caption: 'Table 2: Only Source E1 Active (Figure 03)',
          headers: ['Observation', 'R1 (kΩ)', 'R2 (kΩ)', 'R3 (kΩ)', 'Vab(E1) (V)', 'I(E1) (mA)', 'P(E1) (mW)'],
          rows: [
            ['Experimental', '2.15', '3.34', '0.98', '1.30', '1.31', '1.716'],
            ['Theoretical', '2.15', '3.34', '0.98', '1.30', '1.33', '1.73'],
          ],
        },
      },
      {
        type: 'table',
        table: {
          caption: 'Table 3: Only Source E2 Active (Figure 04)',
          headers: ['Observation', 'R1 (kΩ)', 'R2 (kΩ)', 'R3 (kΩ)', 'Vab(E2) (V)', 'I(E2) (mA)', 'P(E2) (mW)'],
          rows: [
            ['Experimental', '2.15', '3.34', '0.98', '1.68', '1.70', '2.856'],
            ['Theoretical', '2.15', '3.34', '0.98', '1.68', '1.71', '2.87'],
          ],
        },
      },
      {
        type: 'table',
        table: {
          caption: 'Table 4: Verification of Superposition Theorem',
          headers: ['Observation', 'R1 (kΩ)', 'R2 (kΩ)', 'R3 (kΩ)', 'Vab(E1)+Vab(E2) (V)', 'I(E1)+I(E2) (mA)', 'P(E1)+P(E2) (mW)'],
          rows: [
            ['Experimental', '2.15', '3.34', '0.98', '2.98', '3.01', '4.572'],
            ['Theoretical', '2.15', '3.34', '0.98', '2.98', '3.04', '4.60'],
          ],
        },
      },

      { type: 'heading', text: '6. Calculation' },
      {
        type: 'paragraph',
        text: "The theoretical values were calculated using Kirchhoff's Current Law (KCL) at node 'a'. Point 'b' is taken as the reference (0 V), so the voltage at node 'a' is the same as Vab.",
      },
      { type: 'formula', text: '(E1 − Va) / R1 + (E2 − Va) / R2 = Va / R3   ⟹   Va = (E1/R1 + E2/R2) / (1/R1 + 1/R2 + 1/R3)' },
      { type: 'formula', text: 'I = Va / R3     and     P = Va × I' },
      {
        type: 'bullets',
        items: [
          'Case 1 (Both E1 and E2 active): Va = (5/2.15k + 10/3.34k) / (1/2.15k + 1/3.34k + 1/0.98k) = 5.320 mA / 1.785 mS = 2.98 V; I = 2.98 V / 0.98 kΩ = 3.04 mA; P = 2.98 V × 3.04 mA = 9.06 mW.',
          'Case 2 (Only E1 active, E2 = 0 V shorted): Va1 = (5/2.15k) / 1.785 mS = 1.30 V; I1 = 1.30 V / 0.98 kΩ = 1.33 mA; P1 = 1.73 mW.',
          'Case 3 (Only E2 active, E1 = 0 V shorted): Va2 = (10/3.34k) / 1.785 mS = 1.68 V; I2 = 1.68 V / 0.98 kΩ = 1.71 mA; P2 = 2.87 mW.',
          'Superposition check: Va1 + Va2 = 1.30 + 1.68 = 2.98 V; I1 + I2 = 1.33 + 1.71 = 3.04 mA; P1 + P2 = 1.73 + 2.87 = 4.60 mW ≠ P (9.06 mW).',
        ],
      },

      { type: 'heading', text: '7. Result' },
      {
        type: 'paragraph',
        text: 'Adding the individually-measured voltages (1.30 V + 1.68 V = 2.98 V) gives almost the same value as the voltage measured with both sources on (2.99 V). The same is true for current (1.31 mA + 1.70 mA = 3.01 mA, compared with 3.01 mA measured directly). However, adding the individual powers (1.716 mW + 2.856 mW = 4.572 mW) is far smaller than the power measured with both sources on (8.99 mW) — almost half. This confirms that the Superposition Theorem holds true for voltage and current, but not for power.',
      },

      { type: 'heading', text: '8. Report' },
      {
        type: 'numbered',
        items: [
          'The experimental and theoretical values are very close, with a difference of less than 2% in every case due to resistor tolerances, multimeter reading precision, wire/connector resistance, and slight meter loading effect.',
          'To deactivate a source, an ideal voltage source is replaced by a short circuit (wire), and an ideal current source by an open circuit (break). For practical sources, the EMF or current source is removed while retaining its internal resistance.',
          'Power is non-linear (P = V²/R or P = I²R). Since squaring is not linear, power produced by two sources together does not equal the sum of individual powers.',
          'Yes, the Superposition Theorem is verified within ~1% experimental error for voltage and current.',
          'This experiment demonstrated breaking multi-source linear circuits into simpler single-source subcircuits and highlighted that superposition applies only to voltage and current.',
        ],
      },

      { type: 'heading', text: '9. Discussion' },
      {
        type: 'paragraph',
        text: 'This experiment gave a clear, practical demonstration of the Superposition Theorem. By measuring the circuit three times — once with both sources on, and once for each source alone — it was verified that voltage and current add linearly while power does not. The results matched theoretical calculations within a small margin of error, building a strong foundation for analyzing multi-source linear networks.',
      },
    ],
  },
  {
    expNo: '06',
    title: "Verification of Thevenin's Theorem",
    shortTitle: "Thevenin's Theorem",
    courseCode: 'EEE 102',
    pages: 5,
    pdfUrl: '/assets/aistudio/EXP_06._17279f62.pdf',
    pdfFileName: 'EEE102_Exp06_Thevenins_Theorem.pdf',
    docxFileName: 'EEE102_Exp06_Thevenins_Theorem.docx',
    tags: ['Eth = 4.95 V', 'Rth = 546 Ω', 'RL = 390, 680, 820 Ω'],
    summary: 'Finds Thevenin equivalent (Eth, Rth) of a 220 Ω resistor bridge and compares load voltage VL across three loads.',
    blocks: [
      { type: 'heading', text: '1. EXP NAME' },
      { type: 'paragraph', text: "Verification of Thevenin's Theorem", bold: true },

      { type: 'heading', text: '2. OBJECTIVE' },
      {
        type: 'paragraph',
        text: "The objective of this experiment is to verify Thevenin's Theorem. We do this by comparing the load voltage of the original circuit with the load voltage of its Thevenin equivalent circuit.",
      },

      { type: 'heading', text: '3. EQUIPMENT' },
      {
        type: 'bullets',
        items: [
          'Trainer board: 1 unit',
          'DC power supply: 1 unit',
          'Digital multimeter: 1 unit',
          'Resistors, 220 Ω: 4 units',
          'Resistors, 390 Ω, 680 Ω and 820 Ω: 1 unit each',
          'Variable resistor (potentiometer), 1 kΩ: 1 unit',
          'Connecting wires and cords: as required',
        ],
      },

      { type: 'heading', text: '4. CIRCUIT DIAGRAM' },
      {
        type: 'figureNote',
        label: 'Figures 03 – 07',
        description:
          "Figure 03: Original bridge/ladder circuit with Vs = 10 V and R1=R2=R3=R4=220 Ω; Figure 04: Open-circuit voltage Voc = Eth; Figure 05: Shorted source to measure Rth; Figure 06: Load voltage VL in original circuit; Figure 07: Load voltage VL in Thevenin equivalent circuit.",
      },

      { type: 'heading', text: '5. DATA SHEET' },
      {
        type: 'table',
        table: {
          caption: "Table 1: Determination of the Thevenin's equivalent",
          headers: ['Observation', 'R1 (Ω)', 'R2 (Ω)', 'R3 (Ω)', 'R4 (Ω)', 'Vs (V)', 'Eth (V)', 'Rth (Ω)'],
          rows: [
            ['Experimental', '218', '218', '218', '218', '10', '4.95', '546'],
            ['Theoretical', '218', '218', '218', '218', '10', '5.00', '545'],
          ],
        },
      },
      {
        type: 'table',
        table: {
          caption: 'Table 2: Equivalency checking',
          headers: [
            'Parameter',
            'RL = 390 Ω (measured 387 Ω)',
            'RL = 680 Ω (measured 678 Ω)',
            'RL = 820 Ω (measured 806 Ω)',
          ],
          rows: [
            ["VL for Thevenin's circuit (V)", '2.05', '2.76', '2.93'],
            ["VL for Thevenin's equivalent circuit (V)", '2.03', '2.73', '2.93'],
          ],
        },
      },

      { type: 'heading', text: '6. CALCULATION' },
      { type: 'subheading', text: '(a) Theoretical Eth' },
      {
        type: 'paragraph',
        text: 'Remove RL. No current flows through R2 and R4, so Eth is the voltage across R3. Using the voltage divider rule:',
      },
      { type: 'formula', text: 'Eth = Vs × R3 / (R1 + R3) = 10 × 218 / (218 + 218) = 5.00 V' },
      { type: 'subheading', text: '(b) Theoretical Rth' },
      {
        type: 'paragraph',
        text: 'Short the voltage source. Now R1 and R3 are in parallel, and this pair is in series with R2 and R4.',
      },
      { type: 'formula', text: 'R1 ∥ R3 = (218 × 218) / (218 + 218) = 109 Ω   ⟹   Rth = R2 + R4 + (R1 ∥ R3) = 218 + 218 + 109 = 545 Ω' },
      { type: 'subheading', text: '(c) Percentage error for Table 1' },
      {
        type: 'bullets',
        items: [
          'Error in Eth = |5.00 − 4.95| / 5.00 × 100 = 1.0 %',
          'Error in Rth = |545 − 546| / 545 × 100 = 0.18 %',
        ],
      },
      { type: 'subheading', text: '(d) Theoretical VL from the Thevenin equivalent (Eth = 5.00 V, Rth = 545 Ω)' },
      {
        type: 'bullets',
        items: [
          'RL = 387 Ω: VL = 5 × 387 / (545 + 387) = 1935 / 932 = 2.08 V',
          'RL = 678 Ω: VL = 5 × 678 / (545 + 678) = 3390 / 1223 = 2.77 V',
          'RL = 806 Ω: VL = 5 × 806 / (545 + 806) = 4030 / 1351 = 2.98 V',
        ],
      },
      { type: 'subheading', text: '(e) Difference between original & equivalent circuit (Table 2)' },
      {
        type: 'bullets',
        items: [
          '390 Ω: (2.05 − 2.03) / 2.05 × 100 = 0.98 %',
          '680 Ω: (2.76 − 2.73) / 2.76 × 100 = 1.09 %',
          '820 Ω: (2.93 − 2.93) / 2.93 × 100 = 0 %',
        ],
      },
      {
        type: 'table',
        table: {
          caption: '(f) Measured VL compared with theoretical VL',
          headers: ['RL', 'Theoretical VL (V)', 'Measured VL, original circuit (V)', 'Error'],
          rows: [
            ['387 Ω', '2.08', '2.05', '1.26 %'],
            ['678 Ω', '2.77', '2.76', '0.43 %'],
            ['806 Ω', '2.98', '2.93', '1.78 %'],
          ],
        },
      },

      { type: 'heading', text: '7. RESULT' },
      {
        type: 'bullets',
        items: [
          'The experimental Thevenin equivalent is Eth = 4.95 V and Rth = 546 Ω.',
          'The theoretical Thevenin equivalent is Eth = 5.00 V and Rth = 545 Ω.',
          'The load voltages of the original circuit and the Thevenin equivalent circuit are almost equal for all three loads. The difference is at most 1.09 %.',
        ],
      },

      { type: 'heading', text: '8. REPORT' },
      {
        type: 'subheading',
        text: 'Q1. Compare the experimental parameters with the theoretical parameters and mention reasons for discrepancies.',
      },
      {
        type: 'paragraph',
        text: 'Experimental Eth (4.95 V) vs theoretical (5.00 V) differs by 1.0%, and experimental Rth (546 Ω) vs theoretical (545 Ω) differs by 0.18%. Small differences arise from resistor tolerances, multimeter accuracy and loading effect, slight supply variation, breadboard contact resistance, and resistor heating.',
      },
      { type: 'subheading', text: "Q2. Verify Thevenin's theorem from the data listed in Table 2." },
      {
        type: 'paragraph',
        text: "Original vs. equivalent circuit VL values are (2.05 V vs 2.03 V) for 390 Ω, (2.76 V vs 2.73 V) for 680 Ω, and (2.93 V vs 2.93 V) for 820 Ω — matching within 0% to 1.09%. Thus Thevenin's theorem is verified.",
      },
      {
        type: 'subheading',
        text: 'Q3. If RL equals Rth, what will be VL in terms of Eth?',
      },
      {
        type: 'paragraph',
        text: 'VL = Eth × Rth / (Rth + Rth) = Eth / 2. For our data, VL = 4.95 / 2 ≈ 2.48 V (theoretically 2.50 V). This is also the condition for maximum power transfer.',
      },
      { type: 'subheading', text: "Q4. Comment on verification and discrepancies." },
      {
        type: 'paragraph',
        text: "Yes, Thevenin's theorem is verified (~1% agreement). Minor errors come from resistor tolerance, meter precision/internal resistance, potentiometer setting tolerance, loose contacts, and supply variation.",
      },
      { type: 'subheading', text: 'Q5. Discuss what you learn from this experiment.' },
      {
        type: 'paragraph',
        text: 'Any linear network seen from two terminals can be replaced by Eth in series with Rth, greatly simplifying load-variation analysis.',
      },

      { type: 'heading', text: '9. DISCUSSION' },
      {
        type: 'paragraph',
        text: "The measured Thevenin equivalent (Eth = 4.95 V, Rth = 546 Ω) closely matched the calculated values (Eth = 5.00 V, Rth = 545 Ω), and both circuits delivered nearly identical load voltages across all tested loads. Thevenin's theorem is invaluable for analyzing linear bilateral circuits whenever load resistance changes.",
      },
    ],
  },
  {
    expNo: '07',
    title: 'Verification of Maximum Power Transfer Theorem',
    shortTitle: 'Maximum Power Transfer',
    courseCode: 'EEE 102',
    pages: 6,
    pdfUrl: '/assets/aistudio/EXP_07._d2544767.pdf',
    pdfFileName: 'EEE102_Exp07_Maximum_Power_Transfer_Theorem.pdf',
    docxFileName: 'EEE102_Exp07_Maximum_Power_Transfer_Theorem.docx',
    tags: ['PLmax = 11.22 mW', 'RL = Rth = 546 Ω', 'PL vs RL Curve'],
    summary: 'Sweeps RL from 100 Ω to 1000 Ω, proving peak load power PLmax = 11.22 mW occurs at RL = Rth = 546 Ω.',
    blocks: [
      { type: 'heading', text: '1. EXP NAME' },
      { type: 'paragraph', text: 'Verification of Maximum Power Transfer Theorem', bold: true },

      { type: 'heading', text: '2. OBJECTIVE' },
      {
        type: 'paragraph',
        text: 'The objective of this experiment is to verify the Maximum Power Transfer Theorem. The theorem says that a load receives maximum power from a linear DC network when the load resistance RL is equal to the Thevenin resistance Rth of the network.',
      },

      { type: 'heading', text: '3. EQUIPMENT' },
      {
        type: 'bullets',
        items: [
          'Trainer board: 1 unit',
          'DC power supply: 1 unit',
          'Digital multimeter: 1 unit',
          'Resistors, 220 Ω: 4 units',
          'Variable resistor (potentiometer), 1 kΩ: 2 units',
          'Connecting wires and cords: as required',
        ],
      },

      { type: 'heading', text: '4. CIRCUIT DIAGRAM' },
      {
        type: 'figureNote',
        label: 'Figures 03 – 06',
        description:
          'Figure 03: Original network (Vs = 10 V, R1=R2=R3=R4=220 Ω); Figure 04: Open-circuit Eth; Figure 05: Shorted source Rth; Figure 06: Thevenin equivalent (Eth, Rth) connected to variable load RL with voltmeter measuring VL.',
      },

      { type: 'heading', text: '5. DATA SHEET' },
      {
        type: 'table',
        table: {
          caption: "Table 1: Thevenin's equivalent of the network (same circuit as Experiment 06)",
          headers: ['Observation', 'R1 (Ω)', 'R2 (Ω)', 'R3 (Ω)', 'R4 (Ω)', 'Vs (V)', 'Eth (V)', 'Rth (Ω)'],
          rows: [
            ['Experimental', '218', '218', '218', '218', '10', '4.95', '546'],
            ['Theoretical', '218', '218', '218', '218', '10', '5.00', '545'],
          ],
        },
      },
      {
        type: 'table',
        table: {
          caption: 'Table 2: Verify the Maximum Power Transfer Theorem',
          headers: ['Sl. No.', 'Load Resistance, RL (Ω)', 'Load Voltage, VL (V)', 'Load Power, PL = VL² / RL (mW)'],
          rows: [
            ['01', '100', '0.766', '5.87'],
            ['02', '200', '1.327', '8.80'],
            ['03', '300', '1.755', '10.27'],
            ['04', '400', '2.093', '10.95'],
            ['05', 'Same as Rth (546)', '2.475', '11.22'],
            ['06', '700', '2.781', '11.05'],
            ['07', '800', '2.942', '10.82'],
            ['08', '900', '3.081', '10.55'],
            ['09', '1000', '3.202', '10.25'],
          ],
          highlightRowIndex: 4,
        },
      },

      { type: 'heading', text: '6. CALCULATION' },
      { type: 'subheading', text: '(a) Theoretical Thevenin equivalent (R1 = R2 = R3 = R4 = 218 Ω, Vs = 10 V)' },
      {
        type: 'formula',
        text: 'Eth = 10 × 218 / (218 + 218) = 5.00 V     |     Rth = 218 + 218 + (218 ∥ 218) = 545 Ω',
      },
      { type: 'subheading', text: '(b) Load power from measured data (PL = VL² / RL)' },
      {
        type: 'bullets',
        items: [
          'RL = 100 Ω: PL = (0.766)² / 100 = 5.87 mW',
          'RL = 200 Ω: PL = (1.327)² / 200 = 8.80 mW',
          'RL = 300 Ω: PL = (1.755)² / 300 = 10.27 mW',
          'RL = 400 Ω: PL = (2.093)² / 400 = 10.95 mW',
          'RL = 546 Ω (= Rth): PL = (2.475)² / 546 = 11.22 mW',
          'RL = 700 Ω: PL = (2.781)² / 700 = 11.05 mW',
          'RL = 800 Ω: PL = (2.942)² / 800 = 10.82 mW',
          'RL = 900 Ω: PL = (3.081)² / 900 = 10.55 mW',
          'RL = 1000 Ω: PL = (3.202)² / 1000 = 10.25 mW',
        ],
      },
      { type: 'subheading', text: '(c) Theoretical maximum power & (d) Error' },
      {
        type: 'formula',
        text: 'PLmax (theo) = Eth² / (4 Rth) = 25 / (4 × 545) = 11.47 mW     |     Check (meas): (4.95)² / (4 × 546) = 11.22 mW     |     Error = (11.47 − 11.22) / 11.47 × 100 = 2.2 %',
      },

      { type: 'heading', text: '7. RESULT' },
      {
        type: 'bullets',
        items: [
          'The load power increased as RL increased from 100 Ω to 546 Ω, and then decreased as RL increased from 700 Ω to 1000 Ω.',
          'The maximum load power was found at RL = Rth = 546 Ω.',
          'Experimental maximum power: PLmax = 11.22 mW.',
          'Theoretical maximum power: PLmax = 11.47 mW. The error is 2.2 %.',
        ],
      },

      { type: 'heading', text: '8. GRAPH' },
      {
        type: 'figureNote',
        label: 'Figure 07: Load Power PL vs Load Resistance RL',
        description: 'PL rises steeply from 5.87 mW at 100 Ω, peaks at PLmax = 11.22 mW at RL = Rth = 546 Ω, and declines gradually to 10.25 mW at 1000 Ω.',
      },

      { type: 'heading', text: '9. REPORT' },
      {
        type: 'subheading',
        text: 'Q1. Prove mathematically that maximum power transfer occurs when RL = Rth and PLmax = Eth² / (4 Rth).',
      },
      {
        type: 'paragraph',
        text: 'With I = Eth / (Rth + RL), load power is PL = I² RL = Eth² RL / (Rth + RL)². Differentiating with respect to RL: dPL/dRL = Eth² (Rth − RL) / (Rth + RL)³. Setting dPL/dRL = 0 gives RL = Rth. Since d²PL/dRL² = −Eth² / (8 Rth³) < 0 at RL = Rth, this is a maximum. Substituting RL = Rth gives PLmax = Eth² / (4 Rth).',
      },
      {
        type: 'subheading',
        text: 'Q2. Compare experimental PLmax (11.22 mW) with theoretical PLmax (11.47 mW).',
      },
      {
        type: 'paragraph',
        text: 'The 2.2% difference mainly stems from measured Eth (4.95 V vs 5.00 V, since power scales as Eth²), plus resistor tolerances, meter precision, potentiometer setting error, supply voltage drift, and contact resistance.',
      },
      { type: 'subheading', text: 'Q3. Graph PL vs RL' },
      { type: 'paragraph', text: 'The curve peaks clearly at RL = Rth = 546 Ω (11.22 mW), confirming the theorem.' },
      { type: 'subheading', text: 'Q4 & Q5. Verification & Key Takeaway' },
      {
        type: 'paragraph',
        text: 'Maximum power transfer occurs at RL = Rth, where half of total power is delivered to the load and half is dissipated in Rth, giving 50% efficiency. Thus maximum power transfer does not correspond to maximum efficiency.',
      },

      { type: 'heading', text: '10. DISCUSSION' },
      {
        type: 'paragraph',
        text: 'Load power peaked at RL = Rth = 546 Ω with PLmax = 11.22 mW (within 2.2% of theoretical 11.47 mW). This theorem is essential in communication and signal systems where maximizing load power is prioritized over efficiency.',
      },
    ],
  },
  {
    expNo: '08',
    title: 'Study of different types of switches',
    shortTitle: 'Different Types of Switches',
    courseCode: 'EEE 102',
    pages: 4,
    pdfUrl: '/assets/aistudio/Exp_08._81c2071e.pdf',
    pdfFileName: 'EEE102_Exp08_Study_of_Different_Types_of_Switches.pdf',
    docxFileName: 'EEE102_Exp08_Study_of_Different_Types_of_Switches.docx',
    tags: ['SPST, SPDT, DPST, DPDT', '60W vs 100W Series', 'Open/Short Circuit'],
    summary: 'Studies SPST, SPDT, DPST, and DPDT switch circuits, domestic parallel wiring, and 60 W vs 100 W series bulbs.',
    blocks: [
      { type: 'heading', text: '1. EXP NAME:' },
      { type: 'paragraph', text: 'Study of different types of switches.', bold: true },

      { type: 'heading', text: '2. OBJECTIVE:' },
      {
        type: 'paragraph',
        text: 'To understand how the four basic types of switches (SPST, SPDT, DPST and DPDT) work, by using them to control lamps in different circuits.',
      },

      { type: 'heading', text: '3. EQUIPMENT:' },
      {
        type: 'table',
        table: {
          headers: ['Item', 'Quantity'],
          rows: [
            ['Lamp board', '01 unit'],
            ['Lamps (100 W, 60 W)', '01 unit each'],
            ['Switches: SPST, SPDT, DPST, DPDT', '01 unit each'],
            ['Cords and wires', 'As required'],
          ],
        },
      },

      { type: 'heading', text: '4. CIRCUIT DIAGRAM:' },
      {
        type: 'bullets',
        items: [
          'Figure 02: SPST – single lamp connection',
          'Figure 03: SPST – two lamps in parallel',
          'Figure 04: SPST – two lamps in series',
          'Figure 05: SPDT connection',
          'Figure 06: DPST connection (double-pole switch cutting both Line and Neutral)',
          'Figure 07: DPDT connection',
        ],
      },

      { type: 'heading', text: '5. REPORT:' },
      { type: 'subheading', text: '1. What is Open Circuit and what is Short Circuit?' },
      {
        type: 'paragraph',
        text: 'Open circuit: A circuit that has a break in its path, for example an open switch or a cut wire. Current cannot flow, so I = 0 and the load does not work. The full source voltage appears across the break.',
      },
      {
        type: 'paragraph',
        text: 'Short circuit: A circuit where a path of very low resistance (almost 0 Ω) joins two points directly, so the current skips the load. Since I = V/R, the current becomes very large. This can overheat wires, damage the source, and start a fire — which is why fuses and circuit breakers are used.',
      },

      { type: 'subheading', text: '2. What type of switch is most commonly used for domestic purposes?' },
      {
        type: 'paragraph',
        text: 'The SPST (single pole single throw) switch is the most common in homes for simple ON/OFF control of lights, fans, and appliances. The SPDT switch is used when a light must be controlled from two places, such as a staircase.',
      },

      { type: 'subheading', text: '3. Are domestic appliances connected in series or in parallel? Why?' },
      {
        type: 'numbered',
        items: [
          'Every appliance gets the full supply voltage (220 V), so it works at its rated power.',
          'Each appliance can be switched ON or OFF on its own without affecting the others.',
          'If one appliance fails, the others keep working.',
          'Appliances with different power ratings can run together, each drawing the current it needs.',
        ],
      },

      { type: 'subheading', text: '4. If 60 W and 100 W bulbs are connected in series, which glows brighter? Why?' },
      {
        type: 'paragraph',
        text: 'The 60 W bulb glows brighter. In series, the same current flows through both bulbs, so power is P = I²R and the bulb with larger resistance glows brighter (assuming a 220 V supply): R60 = 220² / 60 ≈ 806.7 Ω, R100 = 220² / 100 = 484 Ω, R_total = 1290.7 Ω, I = 220 / 1290.7 ≈ 0.1704 A.',
      },
      {
        type: 'table',
        table: {
          headers: ['Quantity', '60 W bulb', '100 W bulb'],
          rows: [
            ['Resistance', '806.7 Ω', '484 Ω'],
            ['Current (same in both)', '0.1704 A', '0.1704 A'],
            ['Voltage across bulb', '137.5 V', '82.5 V'],
            ['Power used', '23.4 W', '14.1 W'],
          ],
        },
      },
      {
        type: 'paragraph',
        text: 'Note: If connected in parallel, each gets 220 V, so the 100 W bulb glows brighter.',
        italic: true,
      },

      { type: 'subheading', text: '5. Design a circuit so that a bell can be operated individually from three different rooms.' },
      {
        type: 'paragraph',
        text: 'Connect three push-button switches (PB1, PB2, PB3) in parallel with each other, and connect that parallel combination in series with the bell and DC/AC supply. Pressing any single button completes the circuit and rings the bell independently.',
      },

      { type: 'subheading', text: '6. Discuss what you learn from this experiment.' },
      { type: 'paragraph', text: 'See Section 6 (Discussion).' },

      { type: 'subheading', text: '7. Why do bulbs in series glow dimmer, while bulbs in parallel glow brighter?' },
      {
        type: 'paragraph',
        text: 'Series: Total resistance increases (R_total = R1 + R2), current decreases, and voltage is shared between bulbs, so P = I²R drops significantly. Parallel: Each bulb receives full 220 V across its terminals and operates at full rated power.',
      },

      { type: 'subheading', text: '8. What happens in the given diagram (Battery, resistor, and open switch in series)?' },
      {
        type: 'bullets',
        items: [
          'There is no complete path, so current I = 0.',
          'Voltage across the resistor is zero (V = IR = 0) and power P = 0.',
          'The whole battery voltage appears across the open switch contacts.',
          'When closed, current I = V/R flows through the resistor.',
        ],
      },

      { type: 'heading', text: '6. DISCUSSION:' },
      {
        type: 'paragraph',
        text: 'We studied four basic types of switches (SPST, SPDT, DPST, and DPDT) using lamps. SPST acts as a single ON/OFF switch; SPDT selects one of two outputs; DPST safely disconnects both line and neutral lines simultaneously; DPDT acts like two coupled SPDT switches. We also verified why parallel domestic wiring provides full voltage and independent operation, why a 60 W bulb outshines a 100 W bulb in series, and the distinction between open and short circuits.',
      },
    ],
  },
  {
    expNo: '09',
    title: 'Study of I-V Characteristics of General-purpose Diode and Zener Diode',
    shortTitle: 'Diode & Zener I-V Curve',
    courseCode: 'EEE 102',
    pages: 7,
    pdfUrl: '/assets/aistudio/Exp-09._1ec335b5.pdf',
    pdfFileName: 'EEE102_Exp09_IV_Characteristics_of_Diode_and_Zener_Diode.pdf',
    docxFileName: 'EEE102_Exp09_IV_Characteristics_of_Diode_and_Zener_Diode.docx',
    tags: ['IN4007 Diode', 'IN4733A Zener', 'Cut-in ≈ 0.7 V'],
    summary: 'Measures forward and reverse I-V characteristics of IN4007 silicon diode (cut-in ~0.7 V) and discusses Zener diode behavior.',
    blocks: [
      { type: 'heading', text: '1. EXP NAME' },
      { type: 'paragraph', text: 'Study of I-V Characteristics of General-purpose Diode and Zener Diode.', bold: true },

      { type: 'heading', text: '2. OBJECTIVE' },
      {
        type: 'numbered',
        items: [
          'To understand why it is important to study the I-V characteristic of an element.',
          'To study the characteristics of diodes from an experimentally obtained I-V curve.',
          'To use the characteristic curve to solve diode circuits.',
        ],
      },

      { type: 'heading', text: '3. EQUIPMENT' },
      {
        type: 'bullets',
        items: [
          'DC variable power supply (0 – 15 V)',
          'Digital multimeter (to measure VR and VD / VZ)',
          'Resistor, 1 kΩ (measured value = 0.982 kΩ)',
          'General-purpose diode IN4007',
          'Zener diode IN4733A',
          'Breadboard and connecting wires',
        ],
      },

      { type: 'heading', text: '4. CIRCUIT DIAGRAM' },
      {
        type: 'figureNote',
        label: 'Figures 1 – 6',
        description:
          'Figure 1: Forward-biased diode & characteristic curve; Figure 2: Zener diode symbol; Figures 3–6: Forward and reverse test circuits for IN4007 and IN4733A with 1 kΩ current-limiting resistor.',
      },

      { type: 'heading', text: '5. DATA SHEET' },
      {
        type: 'table',
        table: {
          caption: 'Data Table 1: P-N Junction Diode Forward Bias (R = 0.982 kΩ)',
          headers: ['VS (Volt)', 'VD (Volt)', 'VR (Volt)', 'ID = VR / R (mA)'],
          rows: [
            ['0.10', '0.10', '0.00', '0.000'],
            ['0.20', '0.20', '0.00', '0.000'],
            ['0.30', '0.30', '0.00', '0.000'],
            ['0.40', '0.38', '0.02', '0.020'],
            ['0.50', '0.43', '0.07', '0.071'],
            ['0.60', '0.46', '0.13', '0.132'],
            ['0.70', '0.49', '0.20', '0.204'],
            ['0.80', '0.51', '0.29', '0.295'],
            ['0.90', '0.52', '0.37', '0.377'],
            ['1.00', '0.53', '0.46', '0.468'],
            ['2.00', '0.59', '1.40', '1.426'],
            ['5.00', '0.66', '4.34', '4.420'],
            ['10.00', '0.70', '9.29', '9.460'],
            ['15.00', '0.71', '14.34', '14.603'],
          ],
        },
      },
      {
        type: 'table',
        table: {
          caption: 'Data Table 2: P-N Junction Diode Reverse Bias (R = 0.982 kΩ)',
          headers: ['VS (Volt)', 'VD (Volt)', 'VR (Volt)', 'ID = VR / R (mA)'],
          rows: [
            ['0.50', '0.5', '0', '0'],
            ['1.00', '1', '0', '0'],
            ['5.00', '5', '0', '0'],
            ['10.00', '10', '0', '0'],
            ['15.00', '15', '0', '0'],
          ],
        },
      },

      { type: 'heading', text: '6. CALCULATION' },
      { type: 'formula', text: 'ID = VR / R   (with R = 0.982 kΩ, ID is in mA)' },
      {
        type: 'paragraph',
        text: 'Sample KVL check: at VS = 15 V, VD + VR = 0.71 + 14.34 = 15.05 V (difference ≤ 0.05 V across all rows). Diode static resistance RD = VD / ID falls sharply from 18,658 Ω at VD = 0.38 V down to 49 Ω at VD = 0.71 V, showing non-ohmic behavior.',
      },
      {
        type: 'table',
        table: {
          caption: 'Diode resistance (RD = VD / ID)',
          headers: ['VS (V)', 'VD (V)', 'ID (mA)', 'RD = VD / ID (Ω)'],
          rows: [
            ['0.40', '0.38', '0.020', '18,658'],
            ['0.50', '0.43', '0.071', '6,032'],
            ['0.60', '0.46', '0.132', '3,475'],
            ['0.70', '0.49', '0.204', '2,406'],
            ['0.80', '0.51', '0.295', '1,727'],
            ['0.90', '0.52', '0.377', '1,380'],
            ['1.00', '0.53', '0.468', '1,131'],
            ['2.00', '0.59', '1.426', '414'],
            ['5.00', '0.66', '4.420', '149'],
            ['10.00', '0.70', '9.460', '74'],
            ['15.00', '0.71', '14.603', '49'],
          ],
        },
      },

      { type: 'heading', text: '7. RESULT' },
      {
        type: 'bullets',
        items: [
          'Measured resistance: R = 0.982 kΩ.',
          'Forward bias: 0 mA from VD = 0.10 V to 0.30 V; conduction begins near 0.38 V (0.020 mA) and rises sharply around 0.7 V (9.460 mA at 0.70 V; 14.603 mA at 0.71 V).',
          'Cut-in (threshold) voltage of IN4007 silicon diode ≈ 0.7 V.',
          'Reverse bias: 0 mA up to VS = 15 V (no breakdown observed).',
          'Zener diode: no experimental readings recorded; theoretical regulator behavior covered in Report.',
        ],
      },

      { type: 'heading', text: '8. GRAPH' },
      {
        type: 'figureNote',
        label: 'Graphs 1, 2 & 3',
        description:
          'Graph 1: Combined forward & reverse ID vs VD curve showing cut-in knee near 0.7 V; Graph 2: Forward region zoom; Graph 3: Semi-log forward plot confirming exponential Shockley diode equation.',
      },

      { type: 'heading', text: '9. REPORT' },
      {
        type: 'paragraph',
        text: 'Forward bias rises exponentially past the ~0.7 V knee (VD shifts 0.46 V to 0.71 V while ID jumps ~110× from 0.132 mA to 14.603 mA). In reverse bias, the diode acts as an open switch with 0 mA up to 15 V. Theoretically, a Zener diode conducts at ~0.7 V in forward bias and clamps voltage at its Zener breakdown voltage in reverse bias for voltage regulation.',
      },
      {
        type: 'paragraph',
        text: "Does the diode follow Ohm's Law? No — RD drops from 18.7 kΩ to 49 Ω, so it is non-ohmic. Alternative current measurement: insert an ammeter in series or probe across a known series resistor with an oscilloscope.",
      },

      { type: 'heading', text: '10. DISCUSSION' },
      {
        type: 'paragraph',
        text: "The experiment confirmed that the IN4007 silicon diode conducts strongly above ~0.7 V in forward bias, blocks reverse current up to 15 V, and exhibits non-linear I-V characteristics that do not obey Ohm's Law. Small errors arise from 2-decimal DMM rounding, resistor tolerance, supply accuracy, and diode self-heating.",
      },
    ],
  },
  {
    expNo: '10',
    title: 'Study of Application of Diodes: Rectification - Half Wave (HW) and Full Wave (FW) Rectification',
    shortTitle: 'HW & FW Rectification',
    courseCode: 'EEE 102',
    pages: 8,
    pdfUrl: '/assets/aistudio/Exp-10._010585c0.pdf',
    pdfFileName: 'EEE102_Exp10_Diode_Rectification_HW_and_FW.pdf',
    docxFileName: 'EEE102_Exp10_Diode_Rectification_HW_and_FW.docx',
    tags: ['Half Wave', 'Full Wave Bridge', '1 µF & 10 µF Filter'],
    summary: 'Compares Half-Wave (10 Vpp) and Full-Wave Bridge (8 Vpp) rectifiers with no capacitor, 1 µF, and 10 µF filter capacitors.',
    blocks: [
      { type: 'heading', text: '1. EXPERIMENT NAME' },
      {
        type: 'paragraph',
        text: 'Study of Application of Diodes: Rectification - Half Wave (HW) and Full Wave (FW) Rectification.',
        bold: true,
      },

      { type: 'heading', text: '2. OBJECTIVE' },
      {
        type: 'numbered',
        items: [
          'To understand the process of AC to DC conversion.',
          'To compare the half wave and full wave rectification processes.',
          'To study the effect of adding a capacitor (filter) at the output of a rectifier.',
        ],
      },

      { type: 'heading', text: '3. EQUIPMENT' },
      {
        type: 'table',
        table: {
          headers: ['No.', 'Name of item', 'Quantity / Value'],
          rows: [
            ['1', 'Function generator (AC source)', '1 (1 kHz)'],
            ['2', 'Oscilloscope with probes', '1'],
            ['3', 'Digital multimeter (DMM)', '1'],
            ['4', 'Silicon diodes', '1 for HW circuit, 4 for bridge circuit'],
            ['5', 'Load resistor RL', '1 (value used in the lab)'],
            ['6', 'Capacitors', '1 µF and 10 µF'],
            ['7', 'Breadboard and connecting wires', 'As required'],
          ],
        },
      },

      { type: 'heading', text: '4. CIRCUIT DIAGRAM' },
      {
        type: 'figureNote',
        label: 'Figures 5 & 6',
        description:
          'Figure 5: Half Wave Rectifier with 10 Vpp, 1 kHz AC source, single diode D, load resistor RL, and optional parallel filter capacitor C. Figure 6: Full Wave Bridge Rectifier (D1–D4) with RL and filter capacitor C.',
      },

      { type: 'heading', text: '5. DATA SHEET' },
      {
        type: 'table',
        table: {
          headers: ['Rectifier', 'Input / Output wave shape (oscilloscope)', 'Levels read from scope', 'VAC (DMM) (V)', 'VDC (DMM) (V)'],
          rows: [
            ['HW Input', 'Sine wave, 1 kHz', 'Peak = 5 V', '', ''],
            ['HW Output (without capacitor)', 'Positive half cycles only; negative half cycles are zero', 'Peak = 3.4 V', '', ''],
            ['HW Output (with 1 µF)', 'Sawtooth-type ripple, never falls to zero', 'Max = 2.3 V, Min = 1 V', '', ''],
            ['HW Output (with 10 µF)', 'Almost flat with a very small ripple', 'Max = 1.8 V, Min = 1.6 V', '', ''],
            ['FW Input', 'Sine wave, 1 kHz', 'Peak = 4 V', '', ''],
            ['FW Output (without capacitor)', 'Both half cycles positive; two humps per input cycle', 'Peak = 2.8 V', '', ''],
            ['FW Output (with 1 µF)', 'Small ripple, never falls to zero', 'Max = 2.1 V, Min = 1.6 V', '', ''],
            ['FW Output (with 10 µF)', 'Almost flat with a very small ripple', 'Max = 1.9 V, Min = 1.8 V', '', ''],
          ],
        },
      },

      { type: 'heading', text: '6. CALCULATION' },
      { type: 'subheading', text: '(a) Half wave rectifier, theoretical (without capacitor, Vm = 5 V, VD = 0.7 V)' },
      {
        type: 'formula',
        text: 'Vp = 5 − 0.7 = 4.3 V  |  VDC = Vp / π = 1.37 V  |  Vrms = Vp / 2 = 2.15 V  |  VAC = 1.66 V  |  r = 1.21',
      },
      { type: 'subheading', text: '(b) Full wave bridge rectifier, theoretical (without capacitor, Vm = 4 V, 2VD = 1.4 V)' },
      {
        type: 'formula',
        text: 'Vp = 4 − 1.4 = 2.6 V  |  VDC = 2Vp / π = 1.66 V  |  Vrms = Vp / √2 = 1.84 V  |  VAC = 0.80 V  |  r = 0.48',
      },
      { type: 'subheading', text: '(c) Observed scope calculations' },
      {
        type: 'bullets',
        items: [
          'HW without C: VDC ≈ 3.4 / π = 1.08 V',
          'HW with 1 µF: Vr = 2.3 − 1 = 1.3 V; VDC ≈ (2.3 + 1) / 2 = 1.65 V',
          'HW with 10 µF: Vr = 1.8 − 1.6 = 0.2 V; VDC ≈ (1.8 + 1.6) / 2 = 1.70 V',
          'FW without C: VDC ≈ 2 × 2.8 / π = 1.78 V',
          'FW with 1 µF: Vr = 2.1 − 1.6 = 0.5 V; VDC ≈ (2.1 + 1.6) / 2 = 1.85 V',
          'FW with 10 µF: Vr = 1.9 − 1.8 = 0.1 V; VDC ≈ (1.9 + 1.8) / 2 = 1.85 V',
        ],
      },
      { type: 'subheading', text: '(d) Percentage difference & (e) Ripple relation' },
      {
        type: 'paragraph',
        text: 'Peak difference: HW = (4.3 − 3.4)/4.3 × 100 = 20.9%; FW = (2.8 − 2.6)/2.6 × 100 = 7.7%. Since Vr ≈ Vp / (fr · RL · C) with fr = 1 kHz (HW) and 2 kHz (FW), larger C and double ripple frequency reduce ripple dramatically.',
      },

      { type: 'heading', text: '7. RESULT' },
      {
        type: 'table',
        table: {
          caption: 'Peak output without capacitor',
          headers: ['Circuit', 'Theoretical peak (V)', 'Observed peak (V)', 'Difference'],
          rows: [
            ['Half wave (input 5 V peak)', '4.3', '3.4', '20.9 %'],
            ['Full wave (input 4 V peak)', '2.6', '2.8', '7.7 %'],
          ],
        },
      },
      {
        type: 'table',
        table: {
          caption: 'Effect of capacitor (from oscilloscope levels)',
          headers: ['Output', 'Ripple Vr HW (V)', 'Approx. VDC HW (V)', 'Ripple Vr FW (V)', 'Approx. VDC FW (V)'],
          rows: [
            ['Without capacitor', '3.4 (full swing)', '1.08', '2.8 (full swing)', '1.78'],
            ['With 1 µF', '1.3', '1.65', '0.5', '1.85'],
            ['With 10 µF', '0.2', '1.70', '0.1', '1.85'],
          ],
        },
      },

      { type: 'heading', text: '8. GRAPH' },
      {
        type: 'figureNote',
        label: 'Figures A, B & C',
        description:
          'Figure A: Half-wave waveforms (input, unfiltered 3.4 V peak, 1 µF sawtooth 1–2.3 V, 10 µF flat 1.6–1.8 V). Figure B: Full-wave waveforms (unfiltered 2.8 V peak, 1 µF 1.6–2.1 V, 10 µF 1.8–1.9 V). Figure C: Ripple comparison bar chart.',
      },

      { type: 'heading', text: '9. REPORT' },
      {
        type: 'table',
        table: {
          caption: 'Q4. Comparison of HW and FW rectifier performance',
          headers: ['Point', 'Half wave', 'Full wave'],
          rows: [
            ['Part of input used', 'One half cycle', 'Both half cycles'],
            ['Input used in the lab', '10 Vpp (5 V peak)', '8 Vpp (4 V peak)'],
            ['Observed peak (no capacitor)', '3.4 V', '2.8 V'],
            ['Approx. VDC (no capacitor)', '1.08 V', '1.78 V'],
            ['Ripple with 1 µF', '1.3 V', '0.5 V'],
            ['Ripple with 10 µF', '0.2 V', '0.1 V'],
            ['Ripple frequency', '1 kHz', '2 kHz'],
            ['Number of diodes', '1', '4 (bridge)'],
          ],
        },
      },
      {
        type: 'paragraph',
        text: 'Oscilloscope probe note (Q2): All oscilloscope channel ground clips share earth ground, so for a bridge rectifier only the negative load rail (circuit ground) may connect to the ground clip; measuring across AC source terminals requires two channels (CH1 − CH2) to avoid shorting bridge diodes.',
      },

      { type: 'heading', text: '10. DISCUSSION' },
      {
        type: 'paragraph',
        text: 'The experiment confirms that rectifiers convert AC into pulsating DC and shunt filter capacitors (especially 10 µF) smooth the output and raise average DC voltage. Full-wave rectification outperforms half-wave rectification by utilizing both half-cycles, doubling ripple frequency (2 kHz), delivering higher DC output (1.78 V vs 1.08 V unfiltered), and yielding half the ripple even at lower input amplitude.',
      },
    ],
  },
];

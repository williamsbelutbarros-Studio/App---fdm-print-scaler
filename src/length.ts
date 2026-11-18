export type LengthUnit = 'm' | 'cm' | 'mm';

const millimetersPerUnit: Record<LengthUnit, number> = { m: 1000, cm: 10, mm: 1 };

export function convertLength(value: number, from: LengthUnit, to: LengthUnit): number {
  // Remove floating-point noise when converting the editable fields back and forth.
  return Number((value * millimetersPerUnit[from] / millimetersPerUnit[to]).toPrecision(15));
}

const lengthFormatter = new Intl.NumberFormat('pt-BR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 6,
});

export function formatLength(value: number): string {
  return lengthFormatter.format(value);
}

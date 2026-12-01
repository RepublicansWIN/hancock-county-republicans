import type { CSSProperties } from 'react';
import wording from '@/content/wording.json';

const values: Record<string, unknown> = wording;
export function words(key: string, fallback: string) {
  return typeof values[key] === 'string' ? values[key] as string : fallback;
}
const colors: Record<string, string> = {
  '--navy': 'appearanceNavy', '--navy-deep': 'appearanceDeepNavy',
  '--red': 'appearanceRed', '--paper': 'appearanceBackground', '--cream': 'appearanceCream',
};
const overrides: Record<string, string> = {};
for (const [variable, key] of Object.entries(colors)) {
  const value = values[key];
  if (typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)) overrides[variable] = value;
}
const allowedFonts = ['Arial, Helvetica, sans-serif', "Georgia, 'Times New Roman', serif", 'Verdana, Geneva, sans-serif', 'Tahoma, Geneva, sans-serif'];
for (const [variable, key] of [['--font-sans', 'appearanceBodyFont'], ['--font-serif', 'appearanceHeadingFont']]) {
  const value = values[key];
  if (typeof value === 'string' && allowedFonts.includes(value)) overrides[variable] = value;
}
export const themeStyle: CSSProperties = overrides;

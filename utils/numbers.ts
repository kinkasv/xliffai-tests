/** "205,000" → 205000 */
export function parseNumber(value: string): number {
  return Number(value.replace(/,/g, ''));
}

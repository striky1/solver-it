export function parseCities(input: string): string[] {
  const cities = new Map<string, string>();

  for (const part of input.split(',')) {
    const city: string = part.trim();
    const key: string = city.toLowerCase();

    if (city && !cities.has(key)) {
      cities.set(key, city);
    }
  }

  return [...cities.values()];
}

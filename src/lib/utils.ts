export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    motor: 'Motor',
    mobil: 'Mobil',
    truck: 'Truck',
  };
  return labels[category] || category;
}

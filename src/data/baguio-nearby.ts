import records from './baguio-nearby.json';

export interface NearbyPlace {
  slug: string;
  name: string;
  area: string;
  address: string;
  copy: string[];
  photoTip: string[];
  rating?: { value: number; count: string; source: string; url: string };
  source: string;
  manager?: string;
  hours?: string[];
  fee?: string[];
  photo?: { url: string; source: string; credit: string };
}

export const places: NearbyPlace[] = records;
export const nearbyAreas = {
  east: ['Leonard Wood Road and eastern Baguio', 'Leonard Wood Road at silangang Baguio'],
  center: ['Central Baguio', 'Sentro ng Baguio'],
  west: ['Mirador Hill and western Baguio', 'Mirador Hill at kanlurang Baguio'],
  south: ['Camp John Hay and Kennon Road', 'Camp John Hay at Kennon Road'],
  province: ['La Trinidad and Tuba', 'La Trinidad at Tuba'],
} as const;

export function placeMap(name: string, address: string) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(name + ', ' + address);
}

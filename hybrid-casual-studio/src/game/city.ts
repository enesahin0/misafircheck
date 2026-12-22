/** World tour, ten levels per stop. The scene of a stop is a picture in assets/kit; so far only Istanbul is painted and the other stops borrow it. */
export interface City { id: string; painted?: boolean }
export const CITIES: City[] = [
  { id: 'istanbul', painted: true },
  { id: 'newyork' }, { id: 'paris' }, { id: 'tokyo' }, { id: 'cappadocia' }, { id: 'london' },
  { id: 'rome' }, { id: 'reykjavik' }, { id: 'rio' }, { id: 'prague' }, { id: 'sanfrancisco' },
  { id: 'cairo' }, { id: 'barcelona' }, { id: 'vienna' }, { id: 'berlin' }, { id: 'sydney' },
  { id: 'copenhagen' }, { id: 'dubai' }, { id: 'mexico' }, { id: 'singapore' },
];

export const cityOf = (level: number) => Math.floor((level - 1) / 10);
export const cityAt = (index: number) => CITIES[index % CITIES.length];

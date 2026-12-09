import type { Trip } from '@/types/trip';
import { addDays, toISODate, today } from '@/utils/dates';

/** Seed data, generated relative to today so the "upcoming" list is never empty. */
export function createSampleTrips(): Trip[] {
  const now = today();
  const iso = (offset: number) => toISODate(addDays(now, offset));

  return [
    {
      id: 'kyoto',
      destination: 'Kyoto',
      subtitle: 'Japan',
      startDate: iso(12),
      endDate: iso(19),
      cover: 'sunset',
      activities: [
        { id: 'kyoto-1', title: 'Fushimi Inari at sunrise', time: '06:30', completed: true },
        { id: 'kyoto-2', title: 'Tea ceremony in Gion', time: '11:00', completed: false },
        { id: 'kyoto-3', title: 'Arashiyama bamboo grove', time: '14:30', completed: false },
        { id: 'kyoto-4', title: 'Dinner at Pontocho Alley', time: '19:00', completed: false },
      ],
    },
    {
      id: 'lofoten',
      destination: 'Lofoten',
      subtitle: 'Norway',
      startDate: iso(45),
      endDate: iso(52),
      cover: 'ocean',
      activities: [
        { id: 'lofoten-1', title: 'Reinebringen hike', time: '08:00', completed: false },
        { id: 'lofoten-2', title: 'Kayak in Henningsvær', completed: false },
      ],
    },
    {
      id: 'marrakech',
      destination: 'Marrakech',
      subtitle: 'Morocco',
      startDate: iso(78),
      endDate: iso(83),
      cover: 'desert',
      activities: [],
    },
    {
      id: 'patagonia',
      destination: 'Patagonia',
      subtitle: 'Chile',
      startDate: iso(120),
      endDate: iso(131),
      cover: 'forest',
      activities: [
        { id: 'patagonia-1', title: 'Torres del Paine W Trek', completed: false },
        { id: 'patagonia-2', title: 'Book refugio nights', completed: true },
        { id: 'patagonia-3', title: 'Break in hiking boots', completed: false },
      ],
    },
  ];
}

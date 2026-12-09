import type { CoverKey } from '@/constants/theme';

export type Activity = {
  id: string;
  title: string;
  /** Optional time of day, e.g. "09:30". */
  time?: string;
  completed: boolean;
};

export type Trip = {
  id: string;
  destination: string;
  /** Country or region shown under the destination. */
  subtitle?: string;
  /** ISO calendar dates (YYYY-MM-DD). */
  startDate: string;
  endDate: string;
  cover: CoverKey;
  activities: Activity[];
};

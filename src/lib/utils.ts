import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatWeight(weight: number | null): string {
  if (weight === null) return "-";
  return `${weight} lbs`;
}

export function formatDuration(seconds: number | null): string {
  if (seconds === null) return "-";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

export function formatDistance(distance: number | null): string {
  if (distance === null) return "-";
  return `${distance.toFixed(2)} mi`;
}

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getInitials = (name: string | null | undefined) => {
  if (!name) return "U";
  const names = name.split(" ");
  if (names.length > 1 && names[0] && names[1]) {
    return `${names[0][0]}${names[1][0]}`;
  }
  if (names.length > 0 && names[0]) {
    return names[0][0];
  }
  return "U";
};

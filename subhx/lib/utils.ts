import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function changeSetBooleanState(
  setState: (value: (prev: boolean) => boolean) => void
) {
  setState((prev: boolean) => !prev);
}

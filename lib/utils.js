import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}


// Format Date as: April 21, 2024
export function formatDate(date) {
  if (!date) return '';
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(date).toLocaleDateString('en-US', options);
}

// Format Time as: 03:34 PM
export function formatTime(date) {
  if (!date) return '';
  const options = { hour: '2-digit', minute: '2-digit', hour12: true };
  return new Date(date).toLocaleTimeString('en-US', options);
}

export function pickColor<T>(text: string, items: T[]) {
  let sum = 0;
  for (let i = 0; i < text.length; i++) {
    sum += text.charCodeAt(i);
  }
  return items[sum % items.length];
}

export function initials(name: string) {
  const parts = name.trim().split(" ");
  let result = "";
  for (let i = 0; i < parts.length && result.length < 2; i++) {
    if (parts[i]) result += parts[i][0];
  }
  return result.toUpperCase() || "?";
}

export function formatDate(value: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

export function formatFullDate(value: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

export function timeAgo(value: string) {
  const minutes = Math.floor((Date.now() - new Date(value).getTime()) / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "yesterday";
  return `${days} days ago`;
}

export function daysLeft(value: string | null) {
  if (!value) return 0;
  const days = Math.ceil((new Date(value).getTime() - Date.now()) / 86400000);
  return days > 0 ? days : 0;
}

export function toDateInput(value: string | null) {
  return value ? value.slice(0, 10) : "";
}

export function startOfDay(value: string) {
  return value ? `${value}T00:00:00.000Z` : null;
}

export function endOfDay(value: string) {
  return value ? `${value}T23:59:59.000Z` : null;
}

export function todayLabel() {
  return new Date().toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" });
}

export function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}
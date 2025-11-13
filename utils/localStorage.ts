export const load = (key: string) => {
  if (typeof window === "undefined") return null;
  return JSON.parse(localStorage.getItem(key) || "null");
};

export const save = (key: string, value: any) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
};

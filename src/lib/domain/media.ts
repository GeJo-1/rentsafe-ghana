export type Purpose = "presentation" | "evidence";

export type Media = { id: string; owner: string; purpose: Purpose; name: string; type: string; caption: string; order: number; cover: boolean; published: boolean; by: string; at: string; blob?: Blob };

export function checkFile(type: string, size: number): string | null {
  if (["image/jpeg", "image/png", "image/webp"].includes(type)) return size > 10 * 1024 * 1024 ? "Photos must be 10 MB or smaller." : null;
  if (["video/mp4", "video/quicktime"].includes(type)) return size > 25 * 1024 * 1024 ? "Videos must be 25 MB or smaller in this demo." : null;
  return "Use JPG, PNG, WEBP, MP4 or MOV.";
}

/** Only published presentation media is ever shown to the public. */
export const publicView = (items: Media[]) => items.filter((m) => m.purpose === "presentation" && m.published).sort((a, b) => Number(b.cover) - Number(a.cover) || a.order - b.order);

/** Evidence is kept; only presentation media can be removed. */
export const canRemove = (item: Media) => item.purpose === "presentation";

export function move(items: Media[], id: string, by: -1 | 1): Media[] {
  const sorted = [...items].sort((a, b) => a.order - b.order);
  const from = sorted.findIndex((m) => m.id === id);
  const to = from + by;
  if (from < 0 || to < 0 || to >= sorted.length) return items;
  [sorted[from], sorted[to]] = [sorted[to], sorted[from]];
  return sorted.map((m, order) => ({ ...m, order }));
}

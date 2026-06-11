const MONTH_BACKGROUND_API = "/api/month-backgrounds";

export const getMonthBackgroundUrls = async (monthKey: string): Promise<string[]> => {
  try {
    const response = await fetch(`${MONTH_BACKGROUND_API}?monthKey=${encodeURIComponent(monthKey)}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const data = (await response.json()) as string[];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

export const getMonthBackgroundUrl = (urls: string[], minuteEpoch: number): string | null => {
  if (!urls?.length) return null;
    return urls[minuteEpoch % urls.length];
};

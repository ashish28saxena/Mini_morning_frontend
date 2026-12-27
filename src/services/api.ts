export interface Instrument {
  id: number;
  symbol: string;
  name: string;
  sector: string;
}

export interface BriefFlag {
  level: string;
  type: string;
  message: string;
}

export interface BriefCardData {
  symbol: string;
  name: string;
  sector: string;
  close: number;
  dayChangePercent: number;
  volumeRatio: number;
  previous20DayHigh: number;
  previous20DayLow: number;
  insufficientHistory: boolean;
  summary: string;
  flags: BriefFlag[];
}

export interface BriefResponse {
  cards: BriefCardData[];
}

// const API_URL =
//   import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API_URL = `${import.meta.env.VITE_API_URL}/api`;

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return result.data ?? result;
}

export const api = {
  getInstruments: () => request<Instrument[]>("/instruments"),

  getWatchlist: () => request<Instrument[]>("/watchlist"),

  addToWatchlist: (symbol: string) =>
    request<Instrument>("/watchlist", {
      method: "POST",
      body: JSON.stringify({ symbol }),
    }),

  removeFromWatchlist: (symbol: string) =>
    request<{ success: boolean }>(`/watchlist/${encodeURIComponent(symbol)}`, {
      method: "DELETE",
    }),

  getBrief: (date?: string) =>
    request<BriefResponse>(
      `/brief${date ? `?date=${encodeURIComponent(date)}` : ""}`
    ),
};
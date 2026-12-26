
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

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
  getInstruments: () => request<any[]>("/instruments"),

  getWatchlist: () => request<any[]>("/watchlist"),

  addToWatchlist: (symbol: string) =>
    request<any>("/watchlist", {
      method: "POST",
      body: JSON.stringify({ symbol }),
    }),

  removeFromWatchlist: (symbol: string) =>
    request<any>(`/watchlist/${encodeURIComponent(symbol)}`, {
      method: "DELETE",
    }),

  getBrief: (date?: string) =>
    request<any>(
      `/brief${date ? `?date=${encodeURIComponent(date)}` : ""}`
    ),
};

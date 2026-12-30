import type { MarketState } from "../types";

export async function fetchMarketData(): Promise<MarketState> {
  const response = await fetch("/api/market-data", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify({})
  });
  if (!response.ok) throw new Error("AI request failed (" + response.status + ").");
  return response.json();
}

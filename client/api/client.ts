import type {
  KeywordsResponse,
  MentionsResponse,
  PlatformsResponse,
  SummaryResponse,
  TrendsResponse,
  LanguagesResponse,
} from "@shared/api";
import type { ProfileGetResponse, ProfilePutRequest } from "@shared/auth";

async function getJSON<T>(url: string, opts: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("auth.token");
  const headers: any = { ...(opts.headers || {}) };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(url, { ...opts, headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as T;
}

export const api = {
  summary: () => getJSON<SummaryResponse>("/api/summary"),
  mentions: (limit = 50) =>
    getJSON<MentionsResponse>(`/api/mentions?limit=${limit}`),
  trends: (window = 60) =>
    getJSON<TrendsResponse>(`/api/trends?window=${window}`),
  platforms: () => getJSON<PlatformsResponse>("/api/platforms"),
  keywords: (limit = 30) =>
    getJSON<KeywordsResponse>(`/api/keywords?limit=${limit}`),
  languages: () => getJSON<LanguagesResponse>("/api/languages"),
  exportCSV: () => {
    const a = document.createElement("a");
    a.href = "/api/export/csv";
    a.download = `sentiment-export-${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  },
  team: {
    list: () => getJSON<{ items: any[] }>("/api/team"),
    create: (payload: { name: string; email: string }) =>
      getJSON("/api/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }),
    remove: (id: string) => getJSON(`/api/team/${id}`, { method: "DELETE" }),
    update: (id: string, payload: any) =>
      getJSON(`/api/team/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }),
  },
  profile: {
    get: () => getJSON<ProfileGetResponse>("/api/profile"),
    update: (payload: ProfilePutRequest) =>
      getJSON<ProfileGetResponse>("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }),
  },
};

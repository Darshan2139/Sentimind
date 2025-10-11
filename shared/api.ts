/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

export type SentimentLabel = "positive" | "neutral" | "negative";

export interface MentionDTO {
  id: string;
  text: string;
  platform: string;
  user: { handle: string; name: string; avatarUrl: string };
  timestamp: number;
  sentimentScore: number;
  sentimentLabel: SentimentLabel;
  engagement: {
    likes: number;
    shares: number;
    comments: number;
    upvotes?: number;
  };
  keywords: string[];
}

export interface SummaryResponse {
  counts: { positive: number; neutral: number; negative: number };
  total: number;
}

export interface MentionsResponse {
  items: MentionDTO[];
}
export interface TrendsResponse {
  points: { t: number; positive: number; neutral: number; negative: number }[];
}
export interface PlatformsResponse {
  items: { platform: string; count: number }[];
}
export interface KeywordsResponse {
  items: { keyword: string; count: number }[];
}
export interface LanguagesResponse {
  items: { language: string; count: number }[];
}

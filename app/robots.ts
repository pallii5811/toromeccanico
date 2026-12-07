import type { MetadataRoute } from 'next'

// Motori di ricerca e lettori delle AI sono benvenuti: è così che FuturoEventi
// compare nelle risposte di ChatGPT, Perplexity, Gemini e Claude.
const AI = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot']

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      { userAgent: AI, allow: '/' },
    ],
    sitemap: 'https://futuroeventi.it/sitemap.xml',
    host: 'https://futuroeventi.it',
  }
}

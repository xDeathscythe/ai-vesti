# AI Vesti — Projektni Plan

## Koncept
Srpski portal za AI novosti, alate i uticaj na biznis. News agregator + originalni sadržaj.

## Kategorije
1. **AI Novosti** — najnovije vesti iz sveta AI (OpenAI, Google, Meta, Anthropic, lokalni AI projekti)
2. **AI Alati** — recenzije i vodiči za AI alate (ChatGPT, Claude, Gemini, Midjourney, CapCut, itd.)
3. **AI u Biznisu** — kako firme u Srbiji koriste AI za marketing, prodaju, automatizaciju
4. **Google & SEO** — Google algoritam promene, SEO trendovi, Search Console updates
5. **Meta & Social** — Facebook, Instagram, WhatsApp poslovne novosti
6. **E-Commerce** — online prodaja trendovi, WooCommerce/Shopify novosti
7. **Marketing Trendovi** — širi marketing trendovi i statistike

## Sadržaj flow (4 objave dnevno)
- **2 agregirane vesti** — iz svetskih izvora, adaptirane za srpsko tržište
- **1 originalni članak** — vodič, analiza, mišljenje
- **1 stat-based / data članak** — statistike sa izvorima (backlink magnet)

## Izvori za agregaciju
- Search Engine Journal (searchenginejournal.com)
- Search Engine Land (searchengineland.com)
- Social Media Today (socialmediatoday.com)
- Marketing Dive (marketingdive.com)
- TechCrunch AI (techcrunch.com/category/artificial-intelligence)
- The Verge AI (theverge.com/ai-artificial-intelligence)
- OpenAI Blog (openai.com/blog)
- Google AI Blog (ai.google/blog)
- Meta AI Blog (ai.meta.com/blog)
- Anthropic Blog (anthropic.com/news)
- VentureBeat AI (venturebeat.com/ai)
- Ars Technica AI (arstechnica.com/ai)

## Dizajn
- Baziran na Platinum Zenith dizajnu (aurora header, dark/light mode, premium typography)
- Prilagođen za news format (kratki članci, brzo skeniranje, kategorije prominentne)
- Card-based layout za listing (ne dugačka lista)

## Tech stack
- React + Vite (kao PZ)
- Express server za OG meta inject
- Blog engine iz PZ-a (blogData.js → BlogPostPage.jsx)
- RSS feed za čitaoce
- Sitemap za Google

## Hosting
- Hostinger (auto-pull sa GitHub main grane)

## Faze razvoja
1. **Faza 1:** Rebranding PZ → AI Vesti (ime, boje, meta, logo)
2. **Faza 2:** Čišćenje PZ stranica (uklanjanje landing/geo/niche pages)
3. **Faza 3:** News-first homepage (card grid umesto hero + usluge)
4. **Faza 4:** Prvih 20 vesti/članaka
5. **Faza 5:** RSS scraper za automatsko prikupljanje izvora
6. **Faza 6:** Deploy na Hostinger

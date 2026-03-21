import { Link } from 'react-router-dom'
import { blogIndexPosts } from './blog/blogIndexData'

const CATEGORIES = [
  { name: 'AI Novosti', slug: 'ai-novosti', emoji: '🤖' },
  { name: 'AI Alati', slug: 'ai-alati', emoji: '🛠️' },
  { name: 'AI u Biznisu', slug: 'ai-u-biznisu', emoji: '💼' },
  { name: 'Google & SEO', slug: 'google-seo', emoji: '🔍' },
  { name: 'Meta & Social', slug: 'meta-social', emoji: '📱' },
  { name: 'E-Commerce', slug: 'e-commerce', emoji: '🛒' },
  { name: 'Marketing Trendovi', slug: 'marketing-trendovi', emoji: '📊' },
]

export default function HomePage() {
  const latestPosts = blogIndexPosts.slice(0, 12)
  const featuredPost = latestPosts[0]
  const restPosts = latestPosts.slice(1)

  return (
    <div className="aiv-home">
      {/* Hero Section */}
      <section className="aiv-hero">
        <div className="aiv-hero-bg">
          <div className="absolute inset-0 only-dark" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}hero-home-dark.webp)`, backgroundSize: 'cover', backgroundPosition: 'center top', backgroundColor: '#000' }} />
          <div className="absolute inset-0 only-light" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}hero-home-light.webp)`, backgroundSize: 'cover', backgroundPosition: 'center top', backgroundColor: '#fff' }} />
          <div className="absolute inset-0 z-[2] only-dark" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0) 20%, rgba(0,0,0,0.6) 60%, #000000 100%)' }} />
          <div className="absolute inset-0 z-[2] only-light" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0) 20%, rgba(255,255,255,0.6) 60%, #ffffff 100%)' }} />
        </div>

        <div className="aiv-hero-inner">
          <span className="aiv-hero-kicker">AI VESTI</span>
          <h1 className="aiv-hero-title">Sve o AI, marketingu i<br />tehnologiji za srpski biznis</h1>
          <p className="aiv-hero-subtitle">Najnovije vesti, alati i analize iz sveta veštačke inteligencije — prilagođeno za srpsko tržište.</p>
        </div>
      </section>

      {/* Categories */}
      <section className="aiv-categories">
        {CATEGORIES.map(cat => (
          <Link key={cat.slug} to={`/blog?category=${encodeURIComponent(cat.name)}`} className="aiv-cat-chip">
            <span className="aiv-cat-emoji">{cat.emoji}</span>
            <span className="aiv-cat-name">{cat.name}</span>
          </Link>
        ))}
      </section>

      {/* Featured + Grid */}
      <section className="aiv-content">
        {featuredPost && (
          <Link to={`/blog/${featuredPost.slug}`} className="aiv-featured">
            <span className="aiv-featured-cat">{featuredPost.category}</span>
            <h2 className="aiv-featured-title">{featuredPost.title}</h2>
            <p className="aiv-featured-excerpt">{featuredPost.excerpt}</p>
            <div className="aiv-featured-meta">
              <span>{featuredPost.date}</span>
              <span>{featuredPost.readTime}</span>
            </div>
          </Link>
        )}

        <div className="aiv-grid">
          {restPosts.map(post => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="aiv-card">
              <span className="aiv-card-cat">{post.category}</span>
              <h3 className="aiv-card-title">{post.title}</h3>
              <p className="aiv-card-excerpt">{post.excerpt}</p>
              <div className="aiv-card-meta">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="aiv-more">
          <Link to="/blog" className="aiv-more-btn">Sve vesti →</Link>
        </div>
      </section>

      <style>{homeStyles}</style>
    </div>
  )
}

const homeStyles = `
.aiv-home { min-height: 100vh; }

.aiv-hero {
  position: relative;
  padding: 200px 24px 120px;
  overflow: hidden;
}
.aiv-hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}
.aiv-hero-inner {
  position: relative;
  z-index: 10;
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}
.aiv-hero-kicker {
  font-size: 12px;
  letter-spacing: 0.25em;
  color: #60a5fa;
  font-weight: 600;
}
.aiv-hero-title {
  margin: 20px 0;
  font-size: clamp(32px, 5vw, 64px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.04em;
}
.aiv-hero-subtitle {
  font-size: clamp(16px, 2vw, 20px);
  color: var(--ink-2, rgba(255,255,255,0.65));
  line-height: 1.6;
  max-width: 560px;
  margin: 0 auto;
}

.aiv-categories {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  padding: 0 24px 48px;
  max-width: 900px;
  margin: 0 auto;
}
.aiv-cat-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 100px;
  border: 1px solid var(--edge-2, rgba(255,255,255,0.1));
  background: var(--tint, rgba(255,255,255,0.04));
  font-size: 13px;
  color: var(--ink-2, rgba(255,255,255,0.7));
  text-decoration: none;
  transition: all 0.18s;
}
.aiv-cat-chip:hover {
  border-color: #60a5fa;
  color: var(--ink, #fff);
}
.aiv-cat-emoji { font-size: 16px; }

.aiv-content {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px 120px;
}

.aiv-featured {
  display: block;
  padding: 36px;
  border-radius: 20px;
  border: 1px solid var(--edge-2, rgba(255,255,255,0.1));
  background: var(--panel, rgba(255,255,255,0.03));
  text-decoration: none;
  margin-bottom: 32px;
  transition: border-color 0.2s;
}
.aiv-featured:hover { border-color: #60a5fa; }
.aiv-featured-cat {
  display: inline-block;
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #60a5fa;
  margin-bottom: 14px;
  font-weight: 600;
}
.aiv-featured-title {
  font-size: clamp(24px, 3vw, 36px);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.03em;
  margin-bottom: 14px;
  color: var(--ink, #fff);
}
.aiv-featured-excerpt {
  font-size: 16px;
  line-height: 1.6;
  color: var(--ink-2, rgba(255,255,255,0.6));
  margin-bottom: 16px;
}
.aiv-featured-meta {
  display: flex;
  gap: 16px;
  font-size: 13px;
  color: var(--ink-3, rgba(255,255,255,0.4));
}

.aiv-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}
.aiv-card {
  display: block;
  padding: 24px;
  border-radius: 16px;
  border: 1px solid var(--edge-2, rgba(255,255,255,0.08));
  background: var(--panel, rgba(255,255,255,0.02));
  text-decoration: none;
  transition: border-color 0.2s, transform 0.15s;
}
.aiv-card:hover {
  border-color: rgba(255,255,255,0.15);
  transform: translateY(-2px);
}
.aiv-card-cat {
  display: inline-block;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #60a5fa;
  margin-bottom: 10px;
  font-weight: 500;
}
.aiv-card-title {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  margin-bottom: 10px;
  color: var(--ink, #fff);
}
.aiv-card-excerpt {
  font-size: 14px;
  line-height: 1.5;
  color: var(--ink-2, rgba(255,255,255,0.55));
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.aiv-card-meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: var(--ink-3, rgba(255,255,255,0.4));
}

.aiv-more {
  text-align: center;
  margin-top: 40px;
}
.aiv-more-btn {
  display: inline-block;
  padding: 14px 32px;
  border-radius: 12px;
  border: 1px solid var(--edge-2, rgba(255,255,255,0.1));
  color: var(--ink-2, rgba(255,255,255,0.7));
  text-decoration: none;
  font-size: 15px;
  transition: all 0.18s;
}
.aiv-more-btn:hover {
  border-color: #60a5fa;
  color: var(--ink, #fff);
}

@media (max-width: 768px) {
  .aiv-hero { padding: 160px 18px 80px; }
  .aiv-featured { padding: 24px; }
  .aiv-grid { grid-template-columns: 1fr; }
  .aiv-content { padding: 0 18px 80px; }
}
`

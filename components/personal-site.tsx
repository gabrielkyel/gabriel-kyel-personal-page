'use client'

import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Bell, Heart, HeartPulse, House, Instagram, Music2, Sparkles, Users, Youtube } from 'lucide-react'

type Page = 'home' | 'social' | 'music' | 'notice' | 'health'
type Standard = 'asia' | 'who'

const socials = [
  { name: 'TikTok', handle: '@gabrielkyel', url: 'https://tiktok.com/@gabrielkyel', letter: 'tk' },
  { name: 'Instagram', handle: '@gabrielkyel', url: 'https://instagram.com/gabrielkyel', letter: 'ig' },
  { name: 'X', handle: '@gabrielkyel', url: 'https://x.com/gabrielkyel', letter: 'x' },
  { name: 'Threads', handle: '@gabrielkyel', url: 'https://threads.net/@gabrielkyel', letter: '@' },
  { name: 'YouTube', handle: '@gabrielkyel', url: 'https://youtube.com/@gabrielkyel', letter: 'yt' },
  { name: 'Douyin', handle: 'Douyin', url: 'https://www.douyin.com/', letter: 'dy' },
]
const navigation = [
  { id: 'home' as const, label: 'Home', icon: House },
  { id: 'social' as const, label: 'Social', icon: Users },
  { id: 'music' as const, label: 'Music', icon: Music2 },
  { id: 'notice' as const, label: 'Notes', icon: Bell },
  { id: 'health' as const, label: 'Health', icon: HeartPulse },
]

function ExternalLink({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div>
}

function Health() {
  const [standard, setStandard] = useState<Standard>('asia')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [result, setResult] = useState<{ bmi: number; weight: number; height: number; standard: Standard } | null>(null)
  const [error, setError] = useState('')
  const ranges = standard === 'asia' ? [['Underweight', '< 18.5'], ['Normal', '18.5 – < 23'], ['Overweight', '23 – < 25'], ['Obesity I', '25 – < 30'], ['Obesity II', '≥ 30']] : [['Underweight', '< 18.5'], ['Normal', '18.5 – < 25'], ['Overweight', '25 – < 30'], ['Obesity', '≥ 30']]
  function calculate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const w = Number(weight), h = Number(height)
    if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || w > 500 || h < 50 || h > 250) { setError('Please enter a valid weight and height.'); setResult(null); return }
    setError(''); setResult({ bmi: w / ((h / 100) ** 2), weight: w, height: h, standard })
  }
  const category = result ? result.bmi < 18.5 ? 'Underweight' : result.bmi < (result.standard === 'asia' ? 23 : 25) ? 'Normal' : result.bmi < (result.standard === 'asia' ? 25 : 30) ? 'Overweight' : result.standard === 'asia' && result.bmi < 30 ? 'Obesity I' : result.standard === 'asia' ? 'Obesity II' : 'Obesity' : ''
  return <div className="content-column"><SectionHeading eyebrow="A LITTLE CHECK-IN" title="Take care of you." description="A small reminder to make space for your wellbeing." /><div className="glass-panel health-panel"><div className="panel-heading"><div><span className="eyebrow">WELLNESS TOOL</span><h3>BMI calculator</h3></div><HeartPulse size={22} /></div><div className="segments" aria-label="BMI classification standard"><button type="button" className={standard === 'asia' ? 'selected' : ''} aria-pressed={standard === 'asia'} onClick={() => { setStandard('asia'); setResult(null) }}>Asia Pacific</button><button type="button" className={standard === 'who' ? 'selected' : ''} aria-pressed={standard === 'who'} onClick={() => { setStandard('who'); setResult(null) }}>WHO Global</button></div><form onSubmit={calculate} noValidate><div className="fields"><label>Weight <span>kg</span><input type="number" inputMode="decimal" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 60" min="1" max="500" /></label><label>Height <span>cm</span><input type="number" inputMode="decimal" value={height} onChange={e => setHeight(e.target.value)} placeholder="e.g. 165" min="50" max="250" /></label></div>{error && <p className="error" role="alert">{error}</p>}<button className="primary-button" type="submit">Calculate BMI <ArrowUpRight size={17} /></button></form>{result && <div className="result" aria-live="polite"><span className="eyebrow">YOUR RESULT</span><div><strong>{result.bmi.toFixed(1)}</strong><span>{category}<small>Adult BMI · {result.standard === 'asia' ? 'Asia Pacific' : 'WHO Global'}</small></span></div><p>Reference weight range: {(18.5 * (result.height / 100) ** 2).toFixed(1)} – {((result.standard === 'asia' ? 23 : 25) * (result.height / 100) ** 2).toFixed(1)} kg (upper limit not included).</p></div>}<div className="classification"><span className="eyebrow">CLASSIFICATION</span>{ranges.map(([name, value]) => <div className="classification-row" key={name}><span>{name}</span><strong>{value}</strong></div>)}</div><p className="disclaimer">BMI is a screening tool, not a diagnosis. These adult ranges are not intended for children, adolescents, or pregnant people. Your measurements are not saved.</p></div></div>
}

export function PersonalSite({ message, date }: { message: string; date: string }) {
  const [page, setPage] = useState<Page>('home')
  function go(next: Page) { setPage(next); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <div className="site-shell"><header className="topbar"><button className="wordmark" onClick={() => go('home')} aria-label="Gabriel Kyel home"><span className="monogram">g<span>.</span></span><span>GABRIEL KYEL<small>A LITTLE SPACE ON THE INTERNET</small></span></button><span className="topbar-note"><span className="status-dot" /> HERE, ALWAYS</span></header><main className="main-content">
    {page === 'home' && <div className="home-layout"><section className="hero"><div className="hero-image" role="img" aria-label="A peaceful sky over still water"><div className="hero-image-label"><Sparkles size={14} /> A LITTLE CORNER OF THE INTERNET</div><div className="image-caption">A SPACE TO JUST BE <span>✳</span></div></div><div className="hero-copy"><span className="eyebrow"><span className="status-dot" /> HELLO, YOU MADE IT HERE</span><h1>Hi, I&apos;m Gabriel<span>.</span></h1><p>Welcome to my little corner of the internet. A place for things I love, thoughts I keep, and everything in between.</p><button onClick={() => go('social')} className="text-link">Get to know me <ArrowUpRight size={16} /></button></div></section><div className="home-grid"><section className="glass-panel links-panel"><div className="panel-heading"><div><span className="eyebrow">STAY A LITTLE</span><h2>Find me elsewhere<span>.</span></h2></div><ArrowDown size={19} /></div><ExternalLink href="https://sawergabs.vercel.app" className="link-row"><span className="link-icon"><Heart size={19} /></span><span><strong>Sawer Gabs</strong><small>A little support goes a long way</small></span><ArrowUpRight className="link-arrow" size={17} /></ExternalLink><ExternalLink href="https://open.spotify.com/" className="link-row"><span className="link-icon"><Music2 size={19} /></span><span><strong>Spotify playlist</strong><small>Sounds for the in-between</small></span><ArrowUpRight className="link-arrow" size={17} /></ExternalLink><ExternalLink href="https://instagram.com/yhezkielr" className="link-row"><span className="link-icon"><Instagram size={19} /></span><span><strong>@yhezkielr</strong><small>My other Instagram account</small></span><ArrowUpRight className="link-arrow" size={17} /></ExternalLink></section><section className="glass-panel note-panel"><div className="panel-heading"><span className="eyebrow">A NOTE FOR TODAY</span><Sparkles size={19} /></div><span className="quote-mark">“</span><blockquote>{message}</blockquote><div className="note-bottom"><span>{date}</span><button onClick={() => go('notice')} aria-label="Read daily notes"><ArrowUpRight size={18} /></button></div></section></div></div>}
    {page === 'social' && <div className="content-column"><SectionHeading eyebrow="LET'S KEEP IN TOUCH" title="Find me elsewhere." description="A few other places you can find me on the internet." /><section className="glass-panel list-panel"><span className="eyebrow">SOCIAL MEDIA</span>{socials.map(item => <ExternalLink href={item.url} className="social-row" key={item.name}><span className="social-icon">{item.letter}</span><span><strong>{item.name}</strong><small>{item.handle}</small></span><ArrowUpRight size={18} /></ExternalLink>)}</section><section className="glass-panel list-panel"><span className="eyebrow">ANOTHER LITTLE CORNER</span><ExternalLink href="https://instagram.com/yhezkielr" className="social-row"><span className="social-icon"><Instagram size={18} /></span><span><strong>Instagram</strong><small>@yhezkielr</small></span><ArrowUpRight size={18} /></ExternalLink></section></div>}
    {page === 'music' && <div className="content-column"><SectionHeading eyebrow="PRESS PLAY" title="A soundtrack for you." description="A little collection of songs I love." /><section className="glass-panel music-panel"><div className="album-art"><Music2 size={42} strokeWidth={1.2} /><span>SONGS FOR THE IN-BETWEEN</span></div><div className="music-copy"><span className="eyebrow">ON SPOTIFY</span><h3>My playlist<span>.</span></h3><p>For slow mornings, late nights, and everything in between.</p><ExternalLink href="https://open.spotify.com/" className="primary-button">Open Spotify <ArrowUpRight size={17} /></ExternalLink></div></section></div>}
    {page === 'notice' && <div className="content-column"><SectionHeading eyebrow="WORDS TO KEEP CLOSE" title="A little note for you." description="A gentle reminder, just in case you need one today." /><section className="glass-panel big-note"><span className="eyebrow">TODAY · {date.toUpperCase()}</span><span className="quote-mark">“</span><blockquote>{message}</blockquote><p>Take what you need, leave what you don&apos;t.</p></section><section className="glass-panel reminder-panel"><span className="eyebrow">REMIND YOURSELF</span><p>You are allowed to grow at your own pace.<br />You don&apos;t need to be perfect.<br />Rest is also progress.<br />Be kind to yourself.</p></section></div>}
    {page === 'health' && <Health />}
  </main><footer className="footer"><span>© 2026 GABRIEL KYEL</span><span>MADE WITH CARE, FOR YOU <Heart size={13} /></span></footer><nav className="bottom-nav" aria-label="Main navigation">{navigation.map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => go(item.id)} className={page === item.id ? 'active' : ''} aria-current={page === item.id ? 'page' : undefined}><Icon size={19} strokeWidth={1.7} /><span>{item.label}</span></button> })}</nav></div>
}

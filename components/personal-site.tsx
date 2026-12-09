'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Bell, Heart, HeartPulse, House, Music2, Users } from 'lucide-react'
import { getDailyNote } from '@/lib/daily-note'

type Page = 'home' | 'social' | 'music' | 'notice' | 'health'
type Standard = 'asia' | 'who'

const socials = [
  { name: 'TikTok', handle: '@gabrielkyel', url: 'https://tiktok.com/@gabrielkyel', icon: 'tiktok' },
  { name: 'X', handle: '@gabrielkyel', url: 'https://x.com/gabrielkyel', icon: 'x' },
  { name: 'Instagram', handle: '@gabrielkyel', url: 'https://instagram.com/gabrielkyel', icon: 'instagram' },
  { name: 'Threads', handle: '@gabrielkyel', url: 'https://threads.net/@gabrielkyel', icon: 'threads' },
  { name: 'YouTube', handle: '@gabrielkyel', url: 'https://youtube.com/@gabrielkyel', icon: 'youtube' },
  { name: 'Douyin', handle: '@gabrielkyel', url: 'https://www.douyin.com/', icon: 'tiktok' },
]
const navigation = [
  { id: 'home' as const, label: 'Home', icon: House },
  { id: 'social' as const, label: 'Social', icon: Users },
  { id: 'music' as const, label: 'Music', icon: Music2 },
  { id: 'notice' as const, label: 'Notice', icon: Bell },
  { id: 'health' as const, label: 'Health', icon: HeartPulse },
]

function BrandIcon({ name, className = '' }: { name: string; className?: string }) {
  return <img className={`brand-icon ${className}`} src={`https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/${name}/mono.svg`} alt="" aria-hidden="true" />
}
function ExternalLink({ href, children, className = '', label }: { href: string; children: React.ReactNode; className?: string; label?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>{children}</a>
}
function SectionHeading({ title, description }: { title: string; description: string }) {
  return <div className="section-heading"><h2>{title}</h2><p>{description}</p></div>
}
function Health() {
  const [standard, setStandard] = useState<Standard>('asia')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [result, setResult] = useState<{ bmi: number; height: number; standard: Standard } | null>(null)
  const [error, setError] = useState('')
  const ranges = standard === 'asia' ? [['Underweight', '< 18.5'], ['Normal', '18.5 – < 23'], ['Overweight', '23 – < 25'], ['Obesity I', '25 – < 30'], ['Obesity II', '≥ 30']] : [['Underweight', '< 18.5'], ['Normal', '18.5 – < 25'], ['Overweight', '25 – < 30'], ['Obesity', '≥ 30']]
  function calculate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const w = Number(weight), h = Number(height)
    if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || w > 500 || h < 50 || h > 250) { setError('Please enter a valid weight and height.'); setResult(null); return }
    setError(''); setResult({ bmi: w / ((h / 100) ** 2), height: h, standard })
  }
  const category = result ? result.bmi < 18.5 ? 'Underweight' : result.bmi < (result.standard === 'asia' ? 23 : 25) ? 'Normal' : result.bmi < (result.standard === 'asia' ? 25 : 30) ? 'Overweight' : result.standard === 'asia' && result.bmi < 30 ? 'Obesity I' : result.standard === 'asia' ? 'Obesity II' : 'Obesity' : ''
  return <div className="page-content"><SectionHeading title="Health" description="Body Mass Index & Wellness" /><section className="glass-panel section"><h3 className="eyebrow">BMI CALCULATOR</h3><div className="segments" aria-label="BMI classification standard"><button type="button" className={standard === 'asia' ? 'selected' : ''} aria-pressed={standard === 'asia'} onClick={() => { setStandard('asia'); setResult(null) }}>ASIA PASIFIK</button><button type="button" className={standard === 'who' ? 'selected' : ''} aria-pressed={standard === 'who'} onClick={() => { setStandard('who'); setResult(null) }}>WHO GLOBAL</button></div><form onSubmit={calculate} noValidate><div className="fields"><label>Weight (kg)<input type="number" inputMode="decimal" value={weight} onChange={e => setWeight(e.target.value)} placeholder="Enter weight" min="1" max="500" /></label><label>Height (cm)<input type="number" inputMode="decimal" value={height} onChange={e => setHeight(e.target.value)} placeholder="Enter height" min="50" max="250" /></label></div>{error && <p className="error" role="alert">{error}</p>}<button className="primary-button" type="submit">CALCULATE BMI</button></form></section>{result && <section className="glass-panel section result" aria-live="polite"><h3 className="eyebrow">YOUR RESULT</h3><strong>{result.bmi.toFixed(1)}</strong><span>{category}</span><p>Adult BMI · {result.standard === 'asia' ? 'Asia Pacific' : 'WHO Global'}</p><div className="result-range">Normal weight range <b>{(18.5 * (result.height / 100) ** 2).toFixed(1)} – {((result.standard === 'asia' ? 23 : 25) * (result.height / 100) ** 2).toFixed(1)} kg</b></div><p>Upper limit not included.</p></section>}<section className="glass-panel section classification"><h3 className="eyebrow">BMI CLASSIFICATION</h3>{ranges.map(([name, value]) => <div className="classification-row" key={name}><span>{name}</span><strong>{value}</strong></div>)}<p className="disclaimer">Adult BMI classification only. Not intended for children, adolescents or pregnant people. BMI is a screening tool, not a medical diagnosis. Your measurements are not saved.</p></section></div>
}

export function PersonalSite(initialNote: { message: string; date: string }) {
  const [page, setPage] = useState<Page>('home')
  const [{ message, date }, setNote] = useState(initialNote)
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    function refreshNote() {
      clearTimeout(timer)
      setNote(getDailyNote())
      timer = setTimeout(refreshNote, 86400000 - (Date.now() % 86400000) + 100)
    }
    refreshNote()
    window.addEventListener('focus', refreshNote)
    return () => { clearTimeout(timer); window.removeEventListener('focus', refreshNote) }
  }, [])
  function go(next: Page) { setPage(next); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <div className="site-shell"><main className="main-content">
    {page === 'home' && <div className="home-page"><header className="profile"><h1>GABRIEL KYEL</h1><div className="luxury-line" /><div className="profile-socials">{socials.map(item => <ExternalLink key={item.name} href={item.url} label={item.name}><BrandIcon name={item.icon} /></ExternalLink>)}</div></header><section className="glass-panel section"><h2 className="eyebrow">LINKS</h2><ExternalLink href="https://sawergabs.vercel.app" className="link-card"><span className="link-icon icon-champagne"><Heart size={20} /></span><span className="link-info"><strong>Sawer Gabs</strong><small>Support</small></span><ArrowUpRight className="link-arrow" size={17} /></ExternalLink><ExternalLink href="https://open.spotify.com/" className="link-card"><span className="link-icon icon-sage"><BrandIcon name="spotify" /></span><span className="link-info"><strong>Spotify Playlist</strong><small>Listen to my playlist</small></span><ArrowUpRight className="link-arrow" size={17} /></ExternalLink></section><section className="glass-panel section"><h2 className="eyebrow">DAILY NOTE</h2><p className="daily-message">{message}</p><p className="daily-date">{date}</p></section><section className="glass-panel section"><h2 className="eyebrow">OTHER ACCOUNT</h2><ExternalLink href="https://instagram.com/yhezkielr" className="link-card"><span className="link-icon icon-blue"><BrandIcon name="instagram" /></span><span className="link-info"><strong>@yhezkielr</strong><small>Instagram</small></span><ArrowUpRight className="link-arrow" size={17} /></ExternalLink></section><footer className="footer">© 2026</footer></div>}
    {page === 'social' && <div className="page-content"><SectionHeading title="Social" description="Find my accounts." /><section className="glass-panel section social-section"><h3 className="eyebrow">SOCIAL MEDIA</h3>{socials.map(item => <ExternalLink href={item.url} className="social-row" key={item.name}><BrandIcon name={item.icon} /><span><strong>{item.name}</strong><small>{item.handle}</small></span><ArrowUpRight className="link-arrow" size={18} /></ExternalLink>)}</section><section className="glass-panel section social-section"><h3 className="eyebrow">OTHER ACCOUNT</h3><ExternalLink href="https://instagram.com/yhezkielr" className="social-row"><BrandIcon name="instagram" /><span><strong>Instagram</strong><small>@yhezkielr</small></span><ArrowUpRight className="link-arrow" size={18} /></ExternalLink></section></div>}
    {page === 'music' && <div className="page-content"><SectionHeading title="Music" description="My personal playlist." /><section className="glass-panel section"><h3 className="eyebrow">SPOTIFY</h3><div className="playlist-cover"><BrandIcon name="spotify" /></div><h3 className="playlist-title">My Playlist ♡</h3><p className="playlist-desc">Songs I love.</p><ExternalLink href="https://open.spotify.com/" className="primary-button">OPEN SPOTIFY <ArrowUpRight size={14} /></ExternalLink></section></div>}
    {page === 'notice' && <div className="page-content"><SectionHeading title="Daily Notes" description="A message for today." /><section className="glass-panel section"><h3 className="eyebrow">TODAY</h3><p className="daily-message">{message}</p><p className="daily-date">{date}</p></section><section className="glass-panel section"><h3 className="eyebrow">REMIND YOURSELF</h3><p className="note-text">You are allowed to grow at your own pace.<br />You don&apos;t need to be perfect.<br />Rest is also progress.<br />Be kind to yourself.</p></section></div>}
    {page === 'health' && <Health />}
  </main><nav className="bottom-nav" aria-label="Main navigation">{navigation.map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => go(item.id)} className={page === item.id ? 'active' : ''} aria-current={page === item.id ? 'page' : undefined}><Icon size={19} strokeWidth={1.8} /><span>{item.label}</span></button> })}</nav></div>
}

import { Link, useLocation } from 'wouter';
import {
  Activity, ArrowRight, Bookmark, Check, Clock3, Compass, Flame, Globe2,
  Heart, Layers3, MessageCircle, Moon, MoreHorizontal, Play, Plus, Search,
  Shuffle, Sparkles, Sun, TrendingUp, UserRound, UsersRound, X, Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Experience } from '@/data/experiences';
import { useExperiaState } from '@/state/experia-state';

type Theme = 'dark' | 'light';

const navItems: Array<{ label: string; href?: string; icon: LucideIcon; key: string }> = [
  { label: 'Home', href: '/', icon: Compass, key: 'home' },
  { label: 'Explore', href: '/explore', icon: Layers3, key: 'explore' },
  { label: 'Create', href: '/create', icon: Plus, key: 'create' },
  { label: 'Activity', icon: Activity, key: 'activity' },
  { label: 'Profile', href: '/profile', icon: UserRound, key: 'profile' },
];

export function LogoMark() {
  return (
    <div className="flex items-center gap-3" aria-label="Experia">
      <span className="relative grid h-9 w-9 place-items-center rounded-[11px] border border-cyan-300/50 bg-cyan-300 text-[hsl(210,17%,10%)] shadow-[4px_4px_0_hsl(268,55%,52%)]">
        <span className="font-display text-lg font-bold tracking-[-0.08em]">EX</span>
      </span>
      <span className="font-display text-lg font-bold tracking-[0.14em]">EXPERIA</span>
    </div>
  );
}

export function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      data-testid="button-theme-toggle"
      onClick={onToggle}
      className="interactive grid h-10 w-10 place-items-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
    >
      {isDark ? <Sun size={17} strokeWidth={1.8} /> : <Moon size={17} strokeWidth={1.8} />}
    </button>
  );
}

export function Navigation({ onNotice }: { onNotice: (message: string) => void }) {
  const [location] = useLocation();
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[236px] flex-col border-r border-[hsl(var(--border))] bg-[hsl(var(--background))] px-5 py-7 lg:flex">
        <LogoMark />
        <p className="mt-9 max-w-[170px] text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
          A field guide for finding your next interesting thing.
        </p>
        <nav className="mt-10 space-y-2" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.href ? location === item.href : false;
            return item.href ? (
              <Link
                href={item.href}
                key={item.key}
                data-testid={`link-${item.key}`}
                className={`group flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors ${active ? 'bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))]' : 'text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]'}`}
              >
                <Icon size={18} strokeWidth={active ? 2.2 : 1.7} className={active ? 'text-[hsl(var(--primary))]' : ''} />
                {item.label}
                {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[hsl(var(--primary))]" />}
              </Link>
            ) : (
              <button
                type="button"
                key={item.key}
                data-testid={`button-${item.key}`}
                onClick={() => onNotice(`${item.label} is taking shape for the next demo.`)}
                className="group flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium text-[hsl(var(--muted-foreground))] transition-colors hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]"
              >
                <Icon size={18} strokeWidth={1.7} />{item.label}
              </button>
            );
          })}
        </nav>
        <div className="mt-auto rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4">
          <p className="eyebrow text-[10px] text-[hsl(var(--primary))]">V0.1 / OPEN FIELD</p>
          <p className="mt-2 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">No feed to keep up with. Just somewhere to begin.</p>
        </div>
      </aside>
      <nav className="fixed inset-x-0 bottom-0 z-40 flex h-[74px] items-center justify-around border-t border-[hsl(var(--border))] bg-[hsl(var(--background))]/95 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm lg:hidden" aria-label="Mobile navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.href ? location === item.href : false;
          return item.href ? (
            <Link href={item.href} key={item.key} data-testid={`mobile-link-${item.key}`} className={`flex min-w-[58px] flex-col items-center gap-1 py-2 text-[10px] font-medium ${active ? 'text-[hsl(var(--primary))]' : 'text-[hsl(var(--muted-foreground))]'}`}>
              <Icon size={19} strokeWidth={active ? 2.3 : 1.7} />
              {item.label}
            </Link>
          ) : (
            <button type="button" key={item.key} data-testid={`mobile-button-${item.key}`} onClick={() => onNotice(`${item.label} is taking shape for the next demo.`)} className="flex min-w-[58px] flex-col items-center gap-1 py-2 text-[10px] font-medium text-[hsl(var(--muted-foreground))]">
              <Icon size={19} strokeWidth={1.7} />{item.label}
            </button>
          );
        })}
      </nav>
    </>
  );
}

export function TopBar({ theme, onToggle, onNotice }: { theme: Theme; onToggle: () => void; onNotice: (message: string) => void }) {
  const [location, setLocation] = useLocation();
  const { user } = useExperiaState();
  return (
    <header className="sticky top-0 z-20 flex h-[78px] items-center justify-between border-b border-[hsl(var(--border))] bg-[hsl(var(--background))]/95 px-5 backdrop-blur-sm sm:px-8 lg:ml-[236px] lg:px-12">
      <div className="lg:hidden"><LogoMark /></div>
      <div className="hidden items-center gap-2 text-xs text-[hsl(var(--muted-foreground))] lg:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--primary))]" />
        {location === '/explore' ? 'Explore the field' : 'Good things to find'}
      </div>
      <div className="ml-auto flex items-center gap-3">
        <button type="button" data-testid="button-notifications" onClick={() => onNotice('You are all caught up.')} className="hidden items-center gap-2 rounded-full px-3 py-2 text-xs text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--accent))]" /> Nothing urgent
        </button>
        <ThemeToggle theme={theme} onToggle={onToggle} />
        <button type="button" data-testid="button-avatar" onClick={() => setLocation('/profile')} className="grid h-10 w-10 place-items-center rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] font-display text-xs font-bold text-[hsl(var(--foreground))]">{user.avatar}</button>
      </div>
    </header>
  );
}

export function SectionHeader({ eyebrow, title, action, onAction }: { eyebrow?: string; title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="eyebrow mb-2 text-[10px] text-[hsl(var(--muted-foreground))]">{eyebrow}</p>}
        <h2 className="font-display text-xl font-semibold tracking-[-0.03em] text-[hsl(var(--foreground))] sm:text-2xl">{title}</h2>
      </div>
      {action && <button type="button" data-testid={`button-${action.toLowerCase().replaceAll(' ', '-')}`} onClick={onAction} className="group flex shrink-0 items-center gap-1 text-xs font-semibold text-[hsl(var(--primary))] hover:text-[hsl(var(--foreground))]">{action}<ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></button>}
    </div>
  );
}

const accentMap: Record<string, string> = {
  cyan: 'hsl(187 80% 65%)', violet: 'hsl(268 86% 76%)', lime: 'hsl(76 62% 69%)',
  magenta: 'hsl(330 72% 72%)', amber: 'hsl(39 82% 69%)', blue: 'hsl(216 86% 75%)', red: 'hsl(3 71% 63%)',
};

export function ExperienceGlyph({ experience, large = false }: { experience: Experience; large?: boolean }) {
  const color = accentMap[experience.accent] ?? accentMap.cyan;
  return (
    <div className={`relative overflow-hidden rounded-[inherit] ${large ? 'h-full min-h-[230px]' : 'h-[118px]'}`} style={{ backgroundColor: color }}>
      <div className="absolute -right-7 -top-8 h-32 w-32 rounded-full border-[18px] border-[hsl(210,17%,10%)]/15" />
      <div className="absolute bottom-[-34px] left-[-18px] h-24 w-24 rotate-12 border-2 border-[hsl(210,17%,10%)]/30" />
      <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-[hsl(210,17%,10%)]/75 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[hsl(42,28%,94%)]">
        <Sparkles size={11} /> {experience.signal}
      </div>
      <span className="absolute right-4 top-4 font-display text-4xl font-bold tracking-[-0.09em] text-[hsl(210,17%,10%)]/40">{String(experience.id.length).padStart(2, '0')}</span>
    </div>
  );
}

export function ExperienceCard({ experience, compact = false, onOpen, onSave }: { experience: Experience; compact?: boolean; onOpen: () => void; onSave?: () => void }) {
  return (
    <article data-testid={`card-experience-${experience.id}`} className={`group card-surface interactive overflow-hidden rounded-2xl ${compact ? 'min-w-[238px] max-w-[270px]' : ''}`}>
      <button type="button" onClick={onOpen} data-testid={`button-open-${experience.id}`} className="block w-full text-left">
        <ExperienceGlyph experience={experience} />
        <div className="p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="eyebrow text-[9px] text-[hsl(var(--muted-foreground))]">{experience.kind}</span>
            <span className="flex items-center gap-1 text-[10px] text-[hsl(var(--muted-foreground))]"><Clock3 size={11} />{experience.duration}</span>
          </div>
          <h3 className="font-display text-[17px] font-semibold leading-tight tracking-[-0.025em]">{experience.title}</h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">{experience.description}</p>
          <div className="mt-4 flex items-center justify-between text-[10px] text-[hsl(var(--muted-foreground))]">
            <span className="flex items-center gap-1"><UsersRound size={12} />{experience.people}</span>
            <span>{experience.origin}</span>
          </div>
        </div>
      </button>
      {onSave && <div className="flex items-center justify-between border-t border-[hsl(var(--border))] px-4 py-2.5">
        <span className="text-[10px] text-[hsl(var(--muted-foreground))]">by {experience.creator}</span>
        <button type="button" data-testid={`button-save-${experience.id}`} aria-label={`${experience.saved ? 'Unsave' : 'Save'} ${experience.title}`} onClick={onSave} className={`rounded-full p-1.5 ${experience.saved ? 'text-[hsl(var(--primary))]' : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'}`}>
          <Bookmark size={15} fill={experience.saved ? 'currentColor' : 'none'} />
        </button>
      </div>}
    </article>
  );
}

export function ExperienceModal({ experience, onClose, onSave, saved }: { experience: Experience; onClose: () => void; onSave: () => void; saved: boolean }) {
  const [, setLocation] = useLocation();
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[hsl(210,17%,6%)]/75 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="experience-modal-title" className="card-surface max-h-[90dvh] w-full max-w-lg overflow-auto rounded-3xl p-5 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div><p className="eyebrow text-[10px] text-[hsl(var(--primary))]">{experience.kind} / {experience.origin}</p><h2 id="experience-modal-title" className="mt-3 font-display text-3xl font-semibold tracking-[-0.05em]">{experience.title}</h2></div>
          <button type="button" data-testid="button-close-modal" aria-label="Close experience details" onClick={onClose} className="rounded-full p-2 text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]"><X size={18} /></button>
        </div>
        <div className="my-6"><ExperienceGlyph experience={experience} large /></div>
        <p className="text-base leading-relaxed text-[hsl(var(--muted-foreground))]">{experience.description}</p>
        <div className="mt-6 grid grid-cols-3 gap-2 border-y border-[hsl(var(--border))] py-4 text-center">
          <div><p className="eyebrow text-[9px] text-[hsl(var(--muted-foreground))]">Time</p><p className="mt-1 text-sm font-semibold">{experience.duration}</p></div>
          <div><p className="eyebrow text-[9px] text-[hsl(var(--muted-foreground))]">Group size</p><p className="mt-1 text-sm font-semibold">{experience.people}</p></div>
          <div><p className="eyebrow text-[9px] text-[hsl(var(--muted-foreground))]">By</p><p className="mt-1 truncate text-sm font-semibold">{experience.creator}</p></div>
        </div>
        <div className="mt-6 flex gap-3">
          <button type="button" data-testid={`button-begin-${experience.id}`} onClick={() => { onClose(); setLocation(`/experience/${experience.id}`); }} className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[hsl(var(--primary))] px-4 text-sm font-bold text-[hsl(var(--primary-foreground))] hover:brightness-105"><Play size={16} fill="currentColor" /> Begin experience</button>
          <button type="button" data-testid="button-modal-save" aria-label={saved ? 'Remove saved experience' : 'Save experience'} onClick={onSave} className={`grid min-h-12 w-12 place-items-center rounded-xl border ${saved ? 'border-[hsl(var(--primary))] text-[hsl(var(--primary))]' : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]'}`}><Bookmark size={18} fill={saved ? 'currentColor' : 'none'} /></button>
        </div>
      </div>
    </div>
  );
}

export function ToastNotice({ message, onClose }: { message: string; onClose: () => void }) {
  return <div role="status" className="fixed bottom-24 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-3 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3 text-xs font-medium shadow-xl lg:bottom-7"><Check size={15} className="text-[hsl(var(--primary))]" />{message}<button type="button" data-testid="button-dismiss-toast" aria-label="Dismiss message" onClick={onClose} className="ml-1 text-[hsl(var(--muted-foreground))]"><X size={14} /></button></div>;
}

export const IconSet = { ArrowRight, Bookmark, Clock3, Flame, Globe2, Heart, MessageCircle, MoreHorizontal, Search, Shuffle, Sparkles, TrendingUp, Zap };
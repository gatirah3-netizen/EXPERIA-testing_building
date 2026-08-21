import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ArrowRight, CircleDot, Globe2, MoreHorizontal, Search, Shuffle, SlidersHorizontal, Sparkles, X, Zap } from 'lucide-react';
import { Link, Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ExperienceCard, ExperienceModal, Navigation, SectionHeader, ToastNotice, TopBar } from '@/components/experia-ui';
import { categories, experiences, type Experience } from '@/data/experiences';
import NotFound from '@/pages/not-found';
import CreatePage from '@/pages/create';
import ExperiencePlayerPage from '@/pages/experience-player';
import ProfilePage from '@/pages/profile';
import { ExperiaStateProvider, useExperiaState } from '@/state/experia-state';

const queryClient = new QueryClient();
function useExperienceActions() {
  const [selected, setSelected] = useState<Experience | null>(null);
  const [notice, setNotice] = useState('');
  const { user, toggleSaved: persistSaved } = useExperiaState();
  const savedIds = user.savedExperienceIds;

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(''), 3500);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const toggleSaved = (experience: Experience) => {
    setNotice(savedIds.includes(experience.id) ? 'Removed from your field notes.' : 'Saved to your field notes.');
    persistSaved(experience.id);
  };

  return { selected, setSelected, savedIds, toggleSaved, notice, setNotice };
}

function HomePage() {
  const { selected, setSelected, savedIds, toggleSaved, notice, setNotice } = useExperienceActions();
  const [, setLocation] = useLocation();
  const [surprise, setSurprise] = useState<Experience>(experiences[1]);
  const [challengeJoined, setChallengeJoined] = useState(false);
  const forYou = experiences.filter((experience) => experience.group === 'Recommended').slice(0, 3);
  const trending = experiences.filter((experience) => experience.group === 'Trending').slice(0, 4);

  const surpriseMe = () => {
    const next = experiences[Math.floor(Math.random() * experiences.length)];
    setSurprise(next);
    setSelected(next);
  };

  return (
    <>
      <main className="mx-auto max-w-[1360px] px-5 pb-28 pt-8 sm:px-8 lg:ml-[236px] lg:px-12 lg:pb-16 lg:pt-12">
        <section className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,.7fr)]">
          <div className="relative min-h-[440px] overflow-hidden rounded-[28px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-7 sm:p-10 lg:p-12">
            <div className="absolute right-[-8%] top-[12%] h-[290px] w-[290px] rounded-full border border-[hsl(var(--primary))]/30 sm:h-[370px] sm:w-[370px]" />
            <div className="absolute right-[12%] top-[26%] h-[180px] w-[180px] rounded-full border-[28px] border-[hsl(var(--accent))]/25 sm:h-[230px] sm:w-[230px]" />
            <div className="absolute bottom-[-65px] right-[20%] h-52 w-52 rotate-45 border border-[hsl(var(--primary))]/20" />
            <div className="relative z-10 flex h-full max-w-[640px] flex-col">
              <div className="flex items-center gap-2 text-xs font-medium text-[hsl(var(--muted-foreground))]"><span className="h-2 w-2 rounded-full bg-[hsl(var(--primary))]" /> Tuesday, wherever you are</div>
              <h1 className="mt-10 max-w-[570px] font-display text-[clamp(3.4rem,7vw,6.7rem)] font-semibold leading-[.89] tracking-[-0.075em]">Discover<br /><span className="text-[hsl(var(--primary))]">something</span><br />unexpected.</h1>
              <p className="mt-7 max-w-[390px] text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">A little spark for your next hour. Choose a direction, or let the field choose for you.</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-10">
                <button type="button" data-testid="button-surprise-me" onClick={surpriseMe} className="interactive flex min-h-12 items-center gap-2 rounded-xl bg-[hsl(var(--primary))] px-5 text-sm font-bold text-[hsl(var(--primary-foreground))] hover:brightness-105"><Shuffle size={16} /> Surprise Me</button>
                <button type="button" data-testid="button-create-experience" onClick={() => setLocation('/create')} className="interactive flex min-h-12 items-center gap-2 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))]/50 px-5 text-sm font-semibold hover:border-[hsl(var(--primary))]"><Sparkles size={16} className="text-[hsl(var(--accent))]" /> Create Experience</button>
              </div>
            </div>
            <p className="eyebrow absolute bottom-6 right-7 text-[9px] text-[hsl(var(--muted-foreground))] sm:right-10">EXP / 001 — FIND YOUR EDGE</p>
          </div>
          <div className="flex flex-col rounded-[28px] border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] p-6 sm:p-8">
            <div className="flex items-center justify-between"><p className="eyebrow text-[10px] text-[hsl(var(--muted-foreground))]">Your daily signal</p><span className="grid h-8 w-8 place-items-center rounded-full bg-[hsl(var(--card))] text-[hsl(var(--primary))]"><Zap size={15} /></span></div>
            <div className="mt-10">
              <p className="text-xs text-[hsl(var(--muted-foreground))]">If you have nine minutes</p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.05em]">{surprise.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{surprise.description}</p>
            </div>
            <div className="mt-auto pt-12">
              <div className="mb-4 flex items-center justify-between text-xs"><span className="text-[hsl(var(--muted-foreground))]">Signal match</span><span className="font-display font-semibold text-[hsl(var(--foreground))]">high</span></div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[hsl(var(--background))]"><div className="h-full w-[82%] rounded-full bg-[hsl(var(--primary))]" /></div>
              <button type="button" data-testid="button-open-daily-signal" onClick={() => setSelected(surprise)} className="group mt-5 flex items-center gap-2 text-sm font-semibold text-[hsl(var(--primary))]">Open the signal <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></button>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <SectionHeader eyebrow="A shared prompt / 12,481 people in motion" title="Today’s Global Challenge" action={challengeJoined ? 'Joined' : 'Take the prompt'} onAction={() => { setChallengeJoined(!challengeJoined); setNotice(challengeJoined ? 'Challenge left. Your progress is safe.' : 'You joined today’s global challenge.'); }} />
          <div className="grid overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] md:grid-cols-[1fr_1.35fr]">
            <div className="flex min-h-[230px] flex-col justify-between bg-[hsl(var(--accent))] p-6 text-[hsl(var(--accent-foreground))] sm:p-8">
              <div className="flex items-center justify-between"><span className="eyebrow text-[10px] opacity-75">06 / 24 / 25</span><Globe2 size={19} /></div>
              <div><h3 className="max-w-[380px] font-display text-3xl font-semibold leading-[.95] tracking-[-0.05em]">Show us a view you usually miss.</h3><p className="mt-3 text-sm opacity-75">One frame. Any place. No explanation needed.</p></div>
            </div>
            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div className="flex items-center gap-3"><div className="flex -space-x-2"><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[hsl(var(--card))] bg-[hsl(187,65%,47%)] text-[10px] font-bold text-[hsl(210,17%,10%)]">LM</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[hsl(var(--card))] bg-[hsl(39,82%,69%)] text-[10px] font-bold text-[hsl(210,17%,10%)]">TA</span><span className="grid h-8 w-8 place-items-center rounded-full border-2 border-[hsl(var(--card))] bg-[hsl(268,70%,70%)] text-[10px] font-bold text-[hsl(210,17%,10%)]">+9</span></div><span className="text-xs text-[hsl(var(--muted-foreground))]">from 42 cities</span></div>
              <p className="mt-10 max-w-[440px] text-base leading-relaxed text-[hsl(var(--muted-foreground))]">The interesting stuff is usually just outside the frame. Look left, look up, look again. Add your view to the collection.</p>
              <button type="button" data-testid="button-join-challenge" onClick={() => { setChallengeJoined(true); setNotice('Your view is on the way.'); }} className="mt-7 flex min-h-11 w-fit items-center gap-2 rounded-xl border border-[hsl(var(--border))] px-4 text-sm font-semibold hover:border-[hsl(var(--primary))]">{challengeJoined ? <CheckMark /> : <CircleDot size={16} />} {challengeJoined ? 'You’re in' : 'Join the challenge'} <ArrowRight size={15} /></button>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <SectionHeader eyebrow="Picked from your edges" title="For You" action="See all" onAction={() => setNotice('More recommendations are gathering.')} />
          <div className="flex gap-4 overflow-x-auto pb-3">
            {forYou.map((experience) => <ExperienceCard key={experience.id} experience={{ ...experience, saved: savedIds.includes(experience.id) }} compact onOpen={() => setSelected(experience)} onSave={() => toggleSaved(experience)} />)}
          </div>
        </section>

        <section className="mt-16">
          <SectionHeader eyebrow="The field is moving" title="Trending" action="Explore all" onAction={() => setNotice('Use Explore to see the full field.')} />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {trending.map((experience) => <ExperienceCard key={experience.id} experience={{ ...experience, saved: savedIds.includes(experience.id) }} onOpen={() => setSelected(experience)} onSave={() => toggleSaved(experience)} />)}
          </div>
        </section>

        <section className="mt-16 border-t border-[hsl(var(--border))] pt-8">
          <div className="flex items-center justify-between"><div><p className="eyebrow text-[10px] text-[hsl(var(--muted-foreground))]">A little proof of life</p><h2 className="mt-2 font-display text-xl font-semibold tracking-[-0.03em]">Happening around Experia</h2></div><button type="button" data-testid="button-activity-preview" onClick={() => setNotice('The wider activity trail lands soon.')} className="rounded-full border border-[hsl(var(--border))] p-2.5 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"><MoreHorizontal size={17} /></button></div>
          <div className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-3">
            <ActivityPreview color="cyan" initials="AA" copy={<><b>Ada</b> turned a street sign into a museum label.</>} time="2 min ago" />
            <ActivityPreview color="magenta" initials="JH" copy={<><b>Jonas</b> joined <span className="text-[hsl(var(--foreground))]">Show us a view you usually miss.</span></>} time="8 min ago" />
            <ActivityPreview color="lime" initials="SP" copy={<><b>Samira</b> saved <span className="text-[hsl(var(--foreground))]">The 7-Minute Sky Study.</span></>} time="14 min ago" />
          </div>
        </section>
      </main>
      {selected && <ExperienceModal experience={selected} saved={savedIds.includes(selected.id)} onClose={() => setSelected(null)} onSave={() => toggleSaved(selected)} />}
      {notice && <ToastNotice message={notice} onClose={() => setNotice('')} />}
    </>
  );
}

function CheckMark() { return <span className="grid h-4 w-4 place-items-center rounded-full bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"><span className="text-[10px]">✓</span></span>; }

function ActivityPreview({ color, initials, copy, time }: { color: string; initials: string; copy: ReactNode; time: string }) {
  const colorClass: Record<string, string> = { cyan: 'bg-[hsl(187,65%,47%)]', magenta: 'bg-[hsl(330,72%,65%)]', lime: 'bg-[hsl(76,62%,58%)]' };
  return <div className="flex items-center gap-3"><span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${colorClass[color]} text-[10px] font-bold text-[hsl(210,17%,10%)]`}>{initials}</span><p className="text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">{copy}<span className="ml-2 text-[10px] opacity-60">{time}</span></p></div>;
}

function ExplorePage() {
  const { selected, setSelected, savedIds, toggleSaved, notice, setNotice } = useExperienceActions();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [activeGroup, setActiveGroup] = useState('All');
  const filtered = useMemo(() => experiences.filter((experience) => {
    const matchesQuery = `${experience.title} ${experience.description} ${experience.kind} ${experience.origin}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === 'All' || category === 'Local' ? category === 'All' || experience.origin.includes(' ') : category === 'Under 10 min' ? Number.parseInt(experience.duration) < 10 : experience.kind === category;
    const matchesGroup = activeGroup === 'All' || experience.group === activeGroup;
    return matchesQuery && matchesCategory && matchesGroup;
  }), [query, category, activeGroup]);

  const groups = ['All', 'Trending', 'Rising', 'New', 'Recommended'];
  return (
    <>
      <main className="mx-auto max-w-[1360px] px-5 pb-28 pt-8 sm:px-8 lg:ml-[236px] lg:px-12 lg:pb-16 lg:pt-12">
        <div className="flex flex-col justify-between gap-7 border-b border-[hsl(var(--border))] pb-8 md:flex-row md:items-end">
          <div><p className="eyebrow text-[10px] text-[hsl(var(--primary))]">The open field / 12 active paths</p><h1 className="mt-4 max-w-[630px] font-display text-5xl font-semibold leading-[.95] tracking-[-0.07em] sm:text-6xl">Find a new<br /><span className="text-[hsl(var(--accent))]">way in.</span></h1><p className="mt-5 max-w-[470px] text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">Browse small invitations made by curious people everywhere. Search by feeling, time, or a place you want to be.</p></div>
          <div className="max-w-[430px] md:w-[42%]">
            <label htmlFor="experience-search" className="sr-only">Search experiences</label>
            <div className="flex items-center gap-3 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-1 focus-within:border-[hsl(var(--primary))]"><Search size={19} className="shrink-0 text-[hsl(var(--muted-foreground))]" /><input id="experience-search" data-testid="input-search-experiences" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search experiences..." className="min-h-12 w-full bg-transparent text-sm outline-none placeholder:text-[hsl(var(--muted-foreground))]" />{query && <button type="button" data-testid="button-clear-search" aria-label="Clear search" onClick={() => setQuery('')} className="text-[hsl(var(--muted-foreground))]"><X size={16} /></button>}</div>
            <div className="mt-3 flex items-center justify-end gap-2 text-[10px] text-[hsl(var(--muted-foreground))]"><SlidersHorizontal size={13} /> {filtered.length} experiences in view</div>
          </div>
        </div>
        <div className="mt-7 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Experience categories">
          {categories.map((item) => <button type="button" key={item} role="tab" aria-selected={category === item} data-testid={`filter-category-${item.toLowerCase().replaceAll(' ', '-')}`} onClick={() => setCategory(item)} className={`min-h-10 shrink-0 rounded-full border px-4 text-xs font-semibold transition-colors ${category === item ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]' : 'border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'}`}>{item}</button>)}
        </div>
        <div className="mt-10 flex items-center justify-between gap-4">
          <div className="flex gap-1 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-1" role="tablist" aria-label="Browse group">
            {groups.map((group) => <button type="button" role="tab" aria-selected={activeGroup === group} key={group} data-testid={`filter-group-${group.toLowerCase()}`} onClick={() => setActiveGroup(group)} className={`rounded-lg px-3 py-2 text-xs font-semibold sm:px-4 ${activeGroup === group ? 'bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))]' : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'}`}>{group}</button>)}
          </div>
          <span className="hidden items-center gap-2 text-xs text-[hsl(var(--muted-foreground))] sm:flex"><span className="h-2 w-2 rounded-full bg-[hsl(var(--primary))]" /> Updated just now</span>
        </div>
        {filtered.length > 0 ? <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((experience) => <ExperienceCard key={experience.id} experience={{ ...experience, saved: savedIds.includes(experience.id) }} onOpen={() => setSelected(experience)} onSave={() => toggleSaved(experience)} />)}</div> : <div className="card-surface mt-6 flex min-h-[320px] flex-col items-center justify-center rounded-3xl p-8 text-center"><div className="grid h-14 w-14 place-items-center rounded-2xl border border-[hsl(var(--border))] text-[hsl(var(--primary))]"><Search size={22} /></div><h2 className="mt-5 font-display text-xl font-semibold">Nothing in that corner yet.</h2><p className="mt-2 max-w-xs text-sm text-[hsl(var(--muted-foreground))]">Try another phrase or loosen the filters. The field is bigger than it looks.</p><button type="button" data-testid="button-reset-filters" onClick={() => { setQuery(''); setCategory('All'); setActiveGroup('All'); }} className="mt-5 flex min-h-10 items-center gap-2 rounded-xl border border-[hsl(var(--border))] px-4 text-xs font-semibold hover:border-[hsl(var(--primary))]"><Shuffle size={14} /> Reset filters</button></div>}
        <div className="mt-16 grid gap-4 border-t border-[hsl(var(--border))] pt-8 md:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5"><p className="eyebrow text-[10px] text-[hsl(var(--primary))]">A useful nudge</p><p className="mt-3 max-w-[350px] text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">The best experience is rarely the one you expected to choose. Sort by mood, then follow the odd one.</p></div>
          <Link href="/" data-testid="link-back-home" className="group flex items-center justify-between rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--secondary))] p-5 hover:border-[hsl(var(--primary))]"><span><span className="eyebrow block text-[10px] text-[hsl(var(--muted-foreground))]">Not sure where to start?</span><span className="mt-2 block font-display text-lg font-semibold">Let the field surprise you.</span></span><span className="grid h-10 w-10 place-items-center rounded-full bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] transition-transform group-hover:translate-x-1"><Shuffle size={16} /></span></Link>
        </div>
      </main>
      {selected && <ExperienceModal experience={selected} saved={savedIds.includes(selected.id)} onClose={() => setSelected(null)} onSave={() => toggleSaved(selected)} />}
      {notice && <ToastNotice message={notice} onClose={() => setNotice('')} />}
    </>
  );
}

function Router() {
  const { theme, setTheme } = useExperiaState();
  const [notice, setNotice] = useState('');
  useEffect(() => { if (!notice) return; const timeout = window.setTimeout(() => setNotice(''), 3500); return () => window.clearTimeout(timeout); }, [notice]);
  return (
    <div className="app-shell min-h-[100dvh]">
      <Navigation onNotice={setNotice} />
      <TopBar theme={theme} onToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} onNotice={setNotice} />
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/explore" component={ExplorePage} />
         <Route path="/create" component={CreatePage} />
         <Route path="/profile" component={ProfilePage} />
         <Route path="/experience/:id" component={ExperiencePlayerPage} />
        <Route component={NotFound} />
      </Switch>
      {notice && <ToastNotice message={notice} onClose={() => setNotice('')} />}
    </div>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ExperiaStateProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <RoutedErrorBoundary><Router /></RoutedErrorBoundary>
          </WouterRouter>
        </ExperiaStateProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
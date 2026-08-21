import { Award, Check, Coins, Edit3, Flame, Lock, MoreHorizontal, Plus, Sparkles, Target, Trophy, X, Zap } from 'lucide-react';
import { useState, type ReactElement } from 'react';
import { Link } from 'wouter';
import { ToastNotice } from '@/components/experia-ui';
import { useExperiaState } from '@/state/experia-state';

export default function ProfilePage() {
  const { user, createdExperiences, updateProfile, addReward, spendExp } = useExperiaState();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.username);
  const [notice, setNotice] = useState('');
  const save = () => { updateProfile(name); setEditing(false); setNotice('Profile settings saved on this device.'); };
  const dailyDrop = () => { addReward(100, 0, 'Daily drop collected (+100 EXP).'); setNotice('Daily drop collected. +100 EXP'); };
  const marketplace = () => setNotice(spendExp(300, 'Field marketplace placeholder unlocked', 'You need 300 EXP to spend on this placeholder.'));
  const stats = [
    ['Experiences played', user.playedCount, 'completed locally'],
    ['Challenges', user.challenges, 'friends invited'],
    ['Created', user.createdCount, 'local experiences'],
    ['Wins', user.wins, 'best results'],
    ['Reactions', user.reactions, 'field notes'],
  ];
  return <main className="page-enter mx-auto max-w-[1260px] px-5 pb-28 pt-8 sm:px-8 lg:ml-[236px] lg:px-12 lg:pt-12">
    <section className="relative overflow-hidden rounded-[30px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 sm:p-9">
      <div className="absolute right-[-5%] top-[-55%] h-[480px] w-[480px] rounded-full border-[55px] border-[hsl(var(--accent))]/10" />
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-5"><div data-testid="img-avatar" className="grid h-20 w-20 shrink-0 place-items-center rounded-[24px] bg-[hsl(var(--primary))] font-display text-2xl font-bold text-[hsl(var(--primary-foreground))] shadow-[7px_7px_0_hsl(var(--accent))]">{user.avatar}</div><div><p className="eyebrow text-[10px] text-[hsl(var(--primary))]">Field profile / level {user.level}</p><h1 data-testid="text-username" className="mt-2 font-display text-4xl font-semibold tracking-[-.07em]">{user.username}</h1><p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">Curious by practice, adaptable by nature.</p></div></div>
        <button type="button" data-testid="button-edit-profile" onClick={() => setEditing(true)} className="flex min-h-10 w-fit items-center gap-2 rounded-xl border border-[hsl(var(--border))] px-4 text-xs font-semibold hover:border-[hsl(var(--primary))]"><Edit3 size={14} /> Edit Profile</button>
      </div>
      <div className="relative mt-8 grid gap-3 border-t border-[hsl(var(--border))] pt-5 sm:grid-cols-3"><Stat label="XP progress" value={`${user.xp.toLocaleString()} XP`} icon={<Target size={15} />} /><Stat label="EXP balance" value={user.expBalance.toLocaleString()} icon={<Coins size={15} />} /><Stat label="Completed" value={String(user.completedExperienceIds.length)} icon={<Check size={15} />} /></div>
    </section>
    <div className="mt-5 grid gap-5 lg:grid-cols-[.72fr_1.28fr]">
      <section className="space-y-5">
        <div className="card-surface rounded-[26px] p-6"><SectionTitle icon={<Award size={17} />} title="Badges" /><div className="mt-5 flex flex-wrap gap-3">{user.badges.map((badge) => <div key={badge} className="flex items-center gap-2 rounded-xl bg-[hsl(var(--secondary))] px-3 py-3 text-xs font-semibold"><span className="grid h-7 w-7 place-items-center rounded-lg bg-[hsl(var(--accent))] text-[hsl(var(--accent-foreground))]"><Trophy size={14} /></span>{badge}</div>)}</div></div>
        <div className="rounded-[26px] bg-[hsl(var(--accent))] p-6 text-[hsl(var(--accent-foreground))]"><p className="eyebrow text-[9px] opacity-70">Daily field drop</p><h2 className="mt-3 font-display text-2xl font-semibold tracking-[-.04em]">A small reason to return.</h2><p className="mt-2 text-sm opacity-75">Collect today’s drop for a little momentum.</p><button type="button" data-testid="button-daily-drop" onClick={dailyDrop} className="mt-6 flex min-h-11 items-center gap-2 rounded-xl bg-[hsl(var(--accent-foreground))] px-4 text-xs font-bold text-[hsl(var(--accent))]"><Flame size={15} /> Collect +100 EXP</button></div>
        <div className="card-surface rounded-[26px] p-6"><SectionTitle icon={<Coins size={17} />} title="Field marketplace" /><p className="mt-3 text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">A demo spend action for future creator tools. No purchases or loot boxes.</p><button type="button" data-testid="button-marketplace-spend" onClick={marketplace} className="mt-5 flex min-h-10 items-center gap-2 rounded-xl border border-[hsl(var(--border))] px-4 text-xs font-semibold"><Sparkles size={14} /> Spend 300 EXP placeholder</button></div>
      </section>
      <section className="card-surface rounded-[26px] p-6 sm:p-8">
        <div className="flex items-end justify-between"><div><p className="eyebrow text-[10px] text-[hsl(var(--primary))]">Your trail / local only</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-[-.06em]">What you’ve made of the field.</h2></div><button type="button" data-testid="button-profile-more" onClick={() => setNotice('Your full field archive is coming together.')} className="rounded-full border border-[hsl(var(--border))] p-2 text-[hsl(var(--muted-foreground))]"><MoreHorizontal size={17} /></button></div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">{stats.map(([label, value, detail]) => <div key={label} className="rounded-2xl border border-[hsl(var(--border))] p-4"><p className="eyebrow text-[9px] text-[hsl(var(--muted-foreground))]">{label}</p><p className="mt-3 font-display text-3xl font-semibold">{value}</p><p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">{detail}</p></div>)}</div>
        <h3 className="mt-10 border-t border-[hsl(var(--border))] pt-6 font-display text-lg font-semibold">Created Experiences</h3>
        {createdExperiences.length === 0 ? <div data-testid="empty-created-experiences" className="mt-4 rounded-2xl border border-dashed border-[hsl(var(--border))] p-6 text-center"><Plus size={18} className="mx-auto text-[hsl(var(--primary))]" /><p className="mt-3 text-sm font-semibold">Your first experience is still an idea.</p><p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">Shape one in the studio, then find it here.</p><Link href="/create" className="mt-4 inline-flex text-xs font-semibold text-[hsl(var(--primary))]">Open Create <Zap size={13} className="ml-1" /></Link></div> : <div className="mt-4 space-y-2">{createdExperiences.map((item) => <div key={item.id} className="flex items-center justify-between rounded-xl bg-[hsl(var(--secondary))] p-4"><div><p className="text-sm font-semibold">{item.title}</p><p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">{item.category} / {item.duration}</p></div><Check size={16} className="text-[hsl(var(--primary))]" /></div>)}</div>}
        <h3 className="mt-10 border-t border-[hsl(var(--border))] pt-6 font-display text-lg font-semibold">Achievements</h3><div className="mt-4 flex flex-wrap gap-2 text-xs text-[hsl(var(--muted-foreground))]">{user.badges.map((badge) => <span key={badge} className="rounded-full border border-[hsl(var(--border))] px-3 py-2">{badge}</span>)}</div>
        <h3 className="mt-10 border-t border-[hsl(var(--border))] pt-6 font-display text-lg font-semibold">Activity</h3><div className="mt-4 space-y-3">{user.activity.slice(0, 5).map((item, index) => <div key={`${item}-${index}`} className="flex items-center gap-3 text-xs text-[hsl(var(--muted-foreground))]"><span className="h-2 w-2 rounded-full bg-[hsl(var(--primary))]" />{item}</div>)}</div><p className="mt-6 flex items-center gap-2 text-[10px] text-[hsl(var(--muted-foreground))]"><Lock size={12} /> Activity is a local demo trail. DMs and groups are not part of this demo.</p>
      </section>
    </div>
    {editing && <div className="fixed inset-0 z-50 grid place-items-center bg-[hsl(210,17%,6%)]/75 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditing(false); }}><div role="dialog" aria-modal="true" className="card-surface w-full max-w-md rounded-3xl p-6"><div className="flex items-center justify-between"><h2 className="font-display text-2xl font-semibold">Edit profile</h2><button type="button" data-testid="button-close-edit-profile" onClick={() => setEditing(false)} aria-label="Close edit profile"><X size={18} /></button></div><label className="mt-7 block text-xs font-semibold">Display name<input data-testid="input-profile-name" value={name} onChange={(event) => setName(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 text-sm outline-none focus:border-[hsl(var(--primary))]" /></label><button type="button" data-testid="button-save-profile" onClick={save} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[hsl(var(--primary))] text-sm font-bold text-[hsl(var(--primary-foreground))]"><Check size={16} /> Save changes</button></div></div>}
    {notice && <ToastNotice message={notice} onClose={() => setNotice('')} />}
  </main>;
}

function Stat({ label, value, icon }: { label: string; value: string; icon: ReactElement }) {
  return <div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[hsl(var(--secondary))] text-[hsl(var(--primary))]">{icon}</span><div><p className="eyebrow text-[9px] text-[hsl(var(--muted-foreground))]">{label}</p><p className="mt-1 font-display text-lg font-semibold">{value}</p></div></div>;
}

function SectionTitle({ icon, title }: { icon: ReactElement; title: string }) {
  return <div className="flex items-center gap-2"><span className="text-[hsl(var(--primary))]">{icon}</span><h2 className="font-display text-lg font-semibold">{title}</h2></div>;
}
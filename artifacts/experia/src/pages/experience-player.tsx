import { ArrowLeft, ArrowRight, Check, Clock3, RotateCcw, Share2, Sparkles, UsersRound } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'wouter';
import { ResultShareCard } from '@/components/result-share-card';
import { ToastNotice } from '@/components/experia-ui';
import { experiences } from '@/data/experiences';
import { useExperiaState } from '@/state/experia-state';
import type { ExperienceQuestion, ExperienceResult } from '@/types/experia';

const adaptiveQuestions: ExperienceQuestion[] = [
  { id: 'q1', prompt: 'You suddenly receive a completely free day with no responsibilities. What do you do first?', options: ['Explore somewhere new', 'Build/create something', 'Spend time with people', 'Stay home and recharge'] },
  { id: 'q2', prompt: 'You walk into a room where everyone knows each other. You...', options: ['Notice who looks curious', 'Wait for a natural opening', 'Introduce yourself to the nearest person', 'Become an excellent observer'] },
  { id: 'q3', prompt: 'Which kind of problem keeps your attention?', options: ['One with an elegant solution', 'One that helps someone', 'One nobody has named yet', 'One with a surprising constraint'] },
  { id: 'q4', prompt: 'When you learn something new, you tend to...', options: ['Connect it to what you already know', 'Try it immediately', 'Tell someone about it', 'Keep following the next question'] },
  { id: 'q5', prompt: 'Your ideal Saturday has...', options: ['A loose plan and room for detours', 'One great project', 'A new place to wander through', 'Good people and no schedule'] },
  { id: 'q6', prompt: 'A useful idea arrives while you are busy. You...', options: ['Capture it before it disappears', 'Make a note to revisit later', 'Change direction and test it', 'Let it compost in the background'] },
  { id: 'q7', prompt: 'What do you trust most when deciding?', options: ['A pattern I can see', 'A feeling I can’t ignore', 'A conversation with someone I trust', 'A small experiment'] },
  { id: 'q8', prompt: 'The best kind of change feels...', options: ['Like a door I did not know was there', 'A little uncomfortable but useful', 'Playful and energising', 'Earned through patient practice'] },
];

const adaptiveResult: ExperienceResult = { title: 'THE ADAPTIVE EXPLORER', score: 87, description: "You're highly adaptable and curious.", strengths: ['Pattern-spotting', 'Open-minded momentum', 'Comfort with the unknown'], statistic: 'You chose possibility over certainty 6 times.' };

function PlayerStart({ onStart, title, description, isChallenge }: { onStart: () => void; title: string; description: string; isChallenge: boolean }) {
  return <main className="page-enter mx-auto max-w-[1050px] px-5 pb-24 pt-8 sm:px-8 lg:ml-[236px] lg:px-12 lg:pt-12">
    <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"><ArrowLeft size={15} /> Back to the field</Link>
    <section className="relative mt-8 overflow-hidden rounded-[30px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-7 sm:p-12">
      <div className="absolute right-[-8%] top-[-24%] h-[420px] w-[420px] rounded-full border-[38px] border-[hsl(var(--primary))]/10" />
      <div className="relative max-w-[690px]">
        <p className="eyebrow text-[10px] text-[hsl(var(--primary))]">{isChallenge ? 'Social / head to head' : 'Reflect / 8 questions'}</p>
        <h1 className="mt-5 font-display text-[clamp(3rem,8vw,6.7rem)] font-semibold leading-[.88] tracking-[-.08em]">{title}</h1>
        <p className="mt-7 max-w-[500px] text-base leading-relaxed text-[hsl(var(--muted-foreground))]">{description}</p>
        <div className="mt-9 flex flex-wrap items-center gap-5 text-xs text-[hsl(var(--muted-foreground))]"><span className="flex items-center gap-2"><Clock3 size={15} /> 8 min</span><span className="flex items-center gap-2"><UsersRound size={15} /> {isChallenge ? '2 players' : 'just you'}</span><span className="flex items-center gap-2"><Sparkles size={15} /> +50 EXP</span></div>
        <button type="button" data-testid="button-start-experience" onClick={onStart} className="interactive mt-10 flex min-h-13 items-center gap-3 rounded-xl bg-[hsl(var(--primary))] px-6 text-sm font-bold text-[hsl(var(--primary-foreground))]"><Sparkles size={17} /> Start experience <ArrowRight size={16} /></button>
      </div>
    </section>
  </main>;
}

function AdaptivePlayer({ onNotice }: { onNotice: (message: string) => void }) {
  const { completeExperience } = useExperiaState();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState(false);
  const question = adaptiveQuestions[step];
  const progress = ((step + (result ? 1 : 0)) / adaptiveQuestions.length) * 100;
  const choose = (index: number) => {
    setAnswers((current) => [...current.slice(0, step), index]);
    onNotice(index === 0 ? 'That answer tracks with your explorer instinct.' : 'Noted. Your pattern is getting clearer.');
  };
  const next = () => {
    if (answers[step] === undefined) { onNotice('Choose an answer to keep going.'); return; }
    if (step === adaptiveQuestions.length - 1) {
      completeExperience('how-well-do-you-know-yourself');
      setResult(true);
    } else setStep((current) => current + 1);
  };
  if (result) return <ResultView onNotice={onNotice} onAgain={() => { setStep(0); setAnswers([]); setResult(false); }} />;
  return <main className="page-enter mx-auto max-w-[900px] px-5 pb-24 pt-8 sm:px-8 lg:ml-[236px] lg:px-12 lg:pt-12">
    <div className="flex items-center justify-between text-xs text-[hsl(var(--muted-foreground))]"><span className="eyebrow text-[10px] text-[hsl(var(--primary))]">Self study / 00{step + 1}</span><span>{step + 1} of {adaptiveQuestions.length}</span></div>
    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[hsl(var(--secondary))]"><div className="h-full rounded-full bg-[hsl(var(--primary))] transition-[width] duration-500" style={{ width: `${progress}%` }} /></div>
    <section className="mt-12">
      <p className="eyebrow text-[10px] text-[hsl(var(--muted-foreground))]">Question {step + 1}</p>
      <h1 data-testid="text-question-prompt" className="mt-5 max-w-[760px] font-display text-4xl font-semibold leading-[.98] tracking-[-.06em] sm:text-6xl">{question.prompt}</h1>
      <div className="mt-10 grid gap-3">{question.options.map((option, index) => <button type="button" key={option} data-testid={`button-option-${index}`} onClick={() => choose(index)} className={`interactive flex min-h-16 items-center justify-between rounded-2xl border p-4 text-left text-sm font-semibold ${answers[step] === index ? 'border-[hsl(var(--primary))] bg-[hsl(var(--primary))]/10' : 'border-[hsl(var(--border))] bg-[hsl(var(--card))] hover:border-[hsl(var(--primary))]'}`}><span className="flex items-center gap-4"><span className={`grid h-8 w-8 place-items-center rounded-full border text-xs ${answers[step] === index ? 'border-[hsl(var(--primary))] text-[hsl(var(--primary))]' : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]'}`}>{String.fromCharCode(65 + index)}</span>{option}</span>{answers[step] === index && <Check size={18} className="text-[hsl(var(--primary))]" />}</button>)}</div>
      <div className="mt-8 flex justify-end"><button type="button" data-testid="button-next-question" onClick={next} className="interactive flex min-h-12 items-center gap-2 rounded-xl bg-[hsl(var(--foreground))] px-5 text-sm font-bold text-[hsl(var(--background))]">{step === adaptiveQuestions.length - 1 ? 'See my result' : 'Next question'} <ArrowRight size={16} /></button></div>
    </section>
  </main>;
}

function ResultView({ onNotice, onAgain }: { onNotice: (message: string) => void; onAgain: () => void }) {
  return <main className="page-enter mx-auto max-w-[1050px] px-5 pb-24 pt-8 sm:px-8 lg:ml-[236px] lg:px-12 lg:pt-12">
    <div className="mb-8 flex items-center justify-between"><p className="eyebrow text-[10px] text-[hsl(var(--primary))]">Experience complete / +50 EXP</p><span className="flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]"><Check size={15} className="text-[hsl(var(--primary))]" /> Saved to your profile</span></div>
    <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]"><ResultShareCard result={adaptiveResult} onNotice={onNotice} /><div className="space-y-5">
      <div className="card-surface rounded-[28px] p-6 sm:p-8"><p className="eyebrow text-[10px] text-[hsl(var(--muted-foreground))]">Your strengths</p><div className="mt-5 space-y-3">{adaptiveResult.strengths.map((strength, index) => <div key={strength} className="flex items-center gap-3 text-sm"><span className="grid h-7 w-7 place-items-center rounded-full bg-[hsl(var(--secondary))] font-display text-xs text-[hsl(var(--primary))]">0{index + 1}</span>{strength}</div>)}</div><p className="mt-6 border-t border-[hsl(var(--border))] pt-5 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">{adaptiveResult.statistic}</p></div>
      <div className="rounded-[28px] bg-[hsl(var(--accent))] p-6 text-[hsl(var(--accent-foreground))] sm:p-8"><p className="eyebrow text-[10px] opacity-70">Keep the signal moving</p><p className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-.04em]">Your next interesting thing is one choice away.</p><div className="mt-6 flex flex-wrap gap-2"><Link href="/experience/outsmart-your-friend" className="rounded-xl bg-[hsl(var(--accent-foreground))] px-4 py-3 text-xs font-bold text-[hsl(var(--accent))]">Challenge a Friend</Link><Link href="/explore" className="rounded-xl border border-current/30 px-4 py-3 text-xs font-semibold">Explore More</Link></div></div>
    </div></div>
    <button type="button" data-testid="button-play-again" onClick={onAgain} className="mt-7 flex items-center gap-2 text-xs font-semibold text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"><RotateCcw size={14} /> Play Again</button>
  </main>;
}

function ChallengePlayer({ onNotice }: { onNotice: (message: string) => void }) {
  const { addChallenge, addReward } = useExperiaState();
  const [question, setQuestion] = useState(0);
  const [sent, setSent] = useState(false);
  const challengeQuestions = adaptiveQuestions.slice(0, 3);
  const answer = () => {
    if (question < challengeQuestions.length - 1) setQuestion((current) => current + 1);
    else { addChallenge({ id: `challenge-${Date.now()}`, experienceId: 'outsmart-your-friend', friendName: 'Friend', score: 82, status: 'sent' }); addReward(75, 0, 'Challenged a friend (+75 EXP).'); setSent(true); }
  };
  if (sent) return <main className="mx-auto max-w-[900px] px-5 pb-24 pt-8 sm:px-8 lg:ml-[236px] lg:px-12 lg:pt-12"><div className="card-surface rounded-[30px] p-8 text-center sm:p-14"><div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"><Share2 size={28} /></div><p className="eyebrow mt-7 text-[10px] text-[hsl(var(--primary))]">Challenge sent</p><h1 className="mt-3 font-display text-5xl font-semibold tracking-[-.07em]">The field is waiting.</h1><p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">Your friend will see the same questions. We will bring both scores back here when they return.</p><div className="mx-auto mt-9 grid max-w-sm grid-cols-2 gap-3"><div className="rounded-2xl bg-[hsl(var(--secondary))] p-5"><p className="eyebrow text-[9px] text-[hsl(var(--muted-foreground))]">You</p><p className="mt-2 font-display text-4xl font-semibold text-[hsl(var(--primary))]">82</p></div><div className="rounded-2xl border border-dashed border-[hsl(var(--border))] p-5"><p className="eyebrow text-[9px] text-[hsl(var(--muted-foreground))]">Friend</p><p className="mt-2 font-display text-4xl font-semibold">???</p></div></div><Link href="/" className="mt-9 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[hsl(var(--foreground))] px-5 text-xs font-bold text-[hsl(var(--background))]">Back to Home <ArrowRight size={15} /></Link></div></main>;
  const current = challengeQuestions[question];
  return <main className="mx-auto max-w-[900px] px-5 pb-24 pt-8 sm:px-8 lg:ml-[236px] lg:px-12 lg:pt-12"><div className="flex items-center justify-between text-xs text-[hsl(var(--muted-foreground))]"><span className="eyebrow text-[10px] text-[hsl(var(--accent))]">Head to head / {question + 1} of 3</span><span>YOU 82 / FRIEND ???</span></div><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[hsl(var(--secondary))]"><div className="h-full rounded-full bg-[hsl(var(--accent))] transition-[width] duration-500" style={{ width: `${((question + 1) / 3) * 100}%` }} /></div><section className="mt-14"><h1 className="font-display text-4xl font-semibold leading-none tracking-[-.06em] sm:text-6xl">{current.prompt}</h1><div className="mt-9 grid gap-3">{current.options.map((option) => <button type="button" key={option} data-testid={`button-challenge-option-${option.slice(0, 4)}`} onClick={answer} className="interactive flex min-h-15 items-center rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-4 text-left text-sm font-semibold hover:border-[hsl(var(--accent))]">{option}<ArrowRight size={16} className="ml-auto text-[hsl(var(--muted-foreground))]" /></button>)}</div></section><p className="mt-8 flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]"><Sparkles size={14} className="text-[hsl(var(--accent))]" /> Finish to send the challenge and earn +75 EXP.</p></main>;
}

export default function ExperiencePlayerPage() {
  const params = useParams<{ id?: string }>();
  const [, setLocation] = useLocation();
  const [started, setStarted] = useState(false);
  const [notice, setNotice] = useState('');
  const id = params.id ?? 'how-well-do-you-know-yourself';
  const isChallenge = id === 'outsmart-your-friend';
  const experience = useMemo(() => experiences.find((item) => item.id === id), [id]);
  const title = isChallenge ? 'OUTSMART YOUR FRIEND' : id === 'how-well-do-you-know-yourself' ? 'HOW WELL DO YOU KNOW YOURSELF?' : experience?.title ?? 'A NEW FIELD NOTE';
  const description = isChallenge ? 'A quick read on instinct, perspective, and who notices the twist first.' : id === 'how-well-do-you-know-yourself' ? 'Eight small choices. One useful mirror. Find the pattern behind your next move.' : experience?.description ?? 'A local demo experience is ready to begin.';
  if (!started) return <><PlayerStart title={title} description={description} isChallenge={isChallenge} onStart={() => setStarted(true)} />{notice && <ToastNotice message={notice} onClose={() => setNotice('')} />}</>;
  return <>{isChallenge ? <ChallengePlayer onNotice={setNotice} /> : <AdaptivePlayer onNotice={setNotice} />}{notice && <ToastNotice message={notice} onClose={() => setNotice('')} />}<button type="button" onClick={() => setLocation('/')} className="sr-only">Exit</button></>;
}
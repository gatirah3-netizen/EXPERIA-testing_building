import { Check, Copy, Share2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { ExperienceResult } from '@/types/experia';

export function ResultShareCard({ result, onNotice }: { result: ExperienceResult; onNotice: (message: string) => void }) {
  const [copied, setCopied] = useState(false);
  const link = 'experia.demo/experience/how-well-do-you-know-yourself';
  const copyLink = async () => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(`https://${link}`);
      setCopied(true);
      onNotice('Result link copied to your clipboard.');
      window.setTimeout(() => setCopied(false), 1800);
      return;
    }
    onNotice(`Share link ready: https://${link}`);
  };
  const share = async () => {
    const payload = { title: `My EXPERIA result: ${result.title}`, text: `${result.title} — Score ${result.score}`, url: `https://${link}` };
    if (navigator.share) {
      try { await navigator.share(payload); onNotice('Result shared from your field notes.'); } catch { onNotice('Share cancelled. Your result is still safe here.'); }
      return;
    }
    await copyLink();
  };
  return (
    <div data-testid="card-result-share" className="reward-pop relative overflow-hidden rounded-[28px] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 sm:p-8">
      <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border-[22px] border-[hsl(var(--primary))]/15" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold tracking-[.16em]"><span className="grid h-7 w-7 place-items-center rounded-lg bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"><Sparkles size={14} /></span> EXPERIA</div>
          <span className="eyebrow text-[9px] text-[hsl(var(--muted-foreground))]">FIELD NOTE / 087</span>
        </div>
        <p className="eyebrow mt-10 text-[10px] text-[hsl(var(--primary))]">Your read</p>
        <h2 className="mt-3 max-w-[410px] font-display text-4xl font-semibold leading-[.94] tracking-[-.06em]">{result.title}</h2>
        <p className="mt-4 text-sm text-[hsl(var(--muted-foreground))]">{result.description}</p>
        <div className="mt-7 flex items-end justify-between border-t border-[hsl(var(--border))] pt-5">
          <div><p className="eyebrow text-[9px] text-[hsl(var(--muted-foreground))]">Score</p><p data-testid="text-result-score" className="mt-1 font-display text-5xl font-semibold tracking-[-.08em] text-[hsl(var(--primary))]">{result.score}</p></div>
          <div className="max-w-[190px] text-right text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">{link}</div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" data-testid="button-share-result" onClick={share} className="interactive flex min-h-11 items-center gap-2 rounded-xl bg-[hsl(var(--primary))] px-4 text-xs font-bold text-[hsl(var(--primary-foreground))]"><Share2 size={15} /> Share Result</button>
          <button type="button" data-testid="button-copy-result-link" onClick={copyLink} className="interactive flex min-h-11 items-center gap-2 rounded-xl border border-[hsl(var(--border))] px-4 text-xs font-semibold">{copied ? <Check size={15} className="text-[hsl(var(--primary))]" /> : <Copy size={15} />} {copied ? 'Copied' : 'Copy Link'}</button>
        </div>
      </div>
    </div>
  );
}
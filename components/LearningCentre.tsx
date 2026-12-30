'use client';
import { useState } from 'react';
import Section from './Section';
import Reveal from './Reveal';
import { QUIZ } from '@/lib/data';

export default function LearningCentre() {
  const [qi, setQi] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const done = qi >= QUIZ.length;
  const q = QUIZ[Math.min(qi, QUIZ.length - 1)];

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.a) setScore((s) => s + 1);
    setTimeout(() => { setQi((n) => n + 1); setPicked(null); }, 1300);
  };
  const restart = () => { setQi(0); setScore(0); setPicked(null); };

  return (
    <Section id="learning" kicker="Chapter 09 — Academy" title="Learning" highlight="Centre">
      <Reveal>
        <div className="glass rounded-2xl p-8 max-w-2xl">
          {!done ? (
            <>
              <div className="font-mono text-gold text-[.75rem] tracking-[2px] mb-4">QUESTION {qi + 1} / {QUIZ.length} · SCORE {score}</div>
              <div className="font-display text-lg md:text-xl mb-6">{q.q}</div>
              <div className="grid gap-3">
                {q.o.map((opt, i) => {
                  let cls = 'glass hover:border-cyan hover:translate-x-1.5 transition text-left px-5 py-3.5 rounded-xl';
                  if (picked !== null) {
                    if (i === q.a) cls += ' border-[#4dff9d] bg-[#4dff9d]/10';
                    else if (i === picked) cls += ' border-[#ff5d7a] bg-[#ff5d7a]/10';
                  }
                  return <button key={i} onClick={() => choose(i)} disabled={picked !== null} className={cls}>{opt}</button>;
                })}
              </div>
              <p className="font-mono text-[.85rem] text-cyan mt-4 h-5">
                {picked !== null && (picked === q.a ? '✓ CORRECT' : '✗ Not quite — correct answer highlighted.')}
              </p>
            </>
          ) : (
            <div className="text-center py-6">
              <div className="font-mono text-gold text-[.75rem] tracking-[2px] mb-3">RESULT</div>
              <div className="font-display text-2xl mb-2">Complete — {score}/{QUIZ.length}</div>
              <p className="text-stellar/65 mb-6">{score === QUIZ.length ? 'Cosmic mastery achieved. ✦' : 'The universe rewards return visits.'}</p>
              <button onClick={restart} className="font-display text-sm tracking-wide px-7 py-3 rounded-xl bg-gradient-to-r from-electric to-purple text-white">↻ Restart Quiz</button>
            </div>
          )}
        </div>
      </Reveal>
    </Section>
  );
}

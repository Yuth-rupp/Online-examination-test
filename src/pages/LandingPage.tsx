import { useEffect, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { useApp } from '../context/AppContext';
import { HeroSection } from '../components/landing/HeroSection';
import ProctorEyes from '../components/brand/ProctorEyes';
import type { CameraState } from '../types';
import '../styles/landing.css';

const WORDS = ['Stay calm', 'No peeking', 'Show your work', 'Hand it in'];
const STEPS = [
  ['Get your ticket', 'Register for the exam and pass the check-in before the doors open.', '#ffd23f'],
  ['Fill the bubbles', 'Answers save as you go and the server keeps the time.', '#ff8ec0'],
  ['Hand it in', 'Multiple choice is scored at once. Teachers review the written answers.', '#b8a4ff'],
];
const ROLES = [
  ['Student', 'Sit the exam', 'Exam tickets, camera check, autosave and your results.', '#ffd23f'],
  ['Teacher', 'Run the room', 'Question bank, live classroom wall and grading with AI suggestions.', '#ff8ec0'],
  ['Admin', 'Keep it fair', 'Users, exam policy and support tickets.', '#b8a4ff'],
  ['Super Admin', 'See it all', 'Institutions, audit log and backups.', '#c8f560'],
];
const CAMERA: [CameraState, string][] = [['on', 'Camera on'], ['off', 'Camera off'], ['disconnected', 'Disconnected']];
const FAQ = [
  ['Does the camera record video?', 'It sends small snapshots during the exam. Only that exam’s proctors can see them, and they are kept briefly.'],
  ['What if my internet drops?', 'Your answers are kept and saved again when you reconnect. The exam clock keeps running.'],
  ['Who decides if someone cheated?', 'A person does. Warnings are signals for the teacher to review.'],
];

export function LandingPage() {
  const { authStatus, refreshAuthStatus, openAuthModal, darkMode, toggleDarkMode } = useApp();
  const [flipped, setFlipped] = useState<number | null>(null);
  const [camera, setCamera] = useState(0);
  const needsSetup = authStatus?.needsSetup ?? false;
  const canRegister = authStatus?.publicRegistrationEnabled ?? true;
  const name = authStatus?.platformName || 'ExamShield Pro';
  const signIn = () => openAuthModal('login');
  const start = () => openAuthModal(canRegister ? 'register' : 'login');

  useEffect(() => {
    void refreshAuthStatus();
  }, [refreshAuthStatus]);

  const drift = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--mx', String(e.clientX / window.innerWidth - 0.5));
    e.currentTarget.style.setProperty('--my', String(e.clientY / window.innerHeight - 0.5));
  };
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="lp">
      <nav className="lp-nav" aria-label="Primary">
        <strong>{name}</strong>
        <button className="lp-btn white" onClick={() => go('how-it-works')}>How it works</button>
        <button className="lp-btn white" onClick={toggleDarkMode} aria-label="Toggle dark mode">{darkMode ? '☀' : '☾'}</button>
        {!needsSetup && <button className="lp-btn" onClick={signIn}>Sign in</button>}
      </nav>

      {needsSetup ? (
        <main className="lp-block">
          <HeroSection needsSetup demoModeEnabled={Boolean(authStatus?.demoModeEnabled)} onGetStarted={start} onSignIn={signIn} onTryDemo={signIn} />
        </main>
      ) : (
        <header className="lp-block lp-hero" onPointerMove={drift}>
          <ProctorEyes follow size={130} />
          <h1>Show what<br />you know</h1>
          <p style={{ fontSize: 22, margin: 0 }}>Fair exams. Honest proctoring. Zero drama.</p>
          <div className="lp-row">
            <button className="lp-btn" onClick={start}>{canRegister ? 'Join as a student' : 'Sign in'}</button>
            <button className="lp-btn white" onClick={() => go('portals')}>Pick your role</button>
          </div>
          <div className="lp-float l" aria-hidden="true">
            {[1, 0, 2].map((on, i) => <p key={i}>{[0, 1, 2, 3].map((n) => <i key={n} className={n === on ? 'on' : ''} />)}</p>)}
          </div>
          <div className="lp-float r lp-big" style={{ fontSize: 'clamp(40px,6vw,96px)' }} aria-hidden="true">A+</div>
        </header>
      )}

      <div className="lp-tape" aria-hidden="true">
        <div>{[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}</span>)}</div>
      </div>

      <section className="lp-block" id="how-it-works">
        <h2>Three steps to<br />a calm exam</h2>
        {STEPS.map(([title, text, color], i) => (
          <article className="lp-step" key={title} style={{ background: color, top: 90 + i * 24 }}>
            <h3>{i + 1}. {title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="lp-block lp-lilac" id="portals">
        <h2>Four seats,<br />one exam hall</h2>
        <div className="lp-cards">
          {ROLES.map(([role, line, more, color], i) => (
            <button key={role} className="lp-card" aria-pressed={flipped === i} onClick={() => setFlipped(flipped === i ? null : i)} style={{ background: color, '--tilt': `${[-4, 3, -2, 4][i]}deg` } as CSSProperties}>
              <span className="lp-big" style={{ fontSize: 58 }}>{role}</span>
              <span key={String(flipped === i)}>{flipped === i ? more : line}</span>
              <small>{flipped === i ? 'Tap to close' : 'Tap to flip'}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="lp-block lp-blue" style={{ textAlign: 'center' }}>
        <h2>These eyes don’t lie</h2>
        <ProctorEyes camera={CAMERA[camera][0]} size={160} />
        <p style={{ fontSize: 22 }}>{CAMERA[camera][1]}</p>
        <button className="lp-btn" onClick={() => setCamera((camera + 1) % CAMERA.length)}>Try another state</button>
      </section>

      <section className="lp-block lp-pink">
        <h2>Good questions</h2>
        {FAQ.map(([q, a]) => (
          <details key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </section>

      <footer className="lp-block lp-yolk" style={{ textAlign: 'center' }}>
        <div className="lp-big" style={{ fontSize: 'clamp(64px,13vw,210px)' }}>{name}</div>
        <p>Good luck. You’ve got this.</p>
        {!needsSetup && <button className="lp-btn white" onClick={signIn}>Sign in</button>}
      </footer>
    </div>
  );
}

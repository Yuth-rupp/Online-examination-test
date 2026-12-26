import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { CameraState } from '../../types';

interface ProctorEyesProps {
  camera?: CameraState;
  warning?: boolean;
  covered?: boolean; // close while a password field has focus
  follow?: boolean; // never true inside the exam room
  size?: number;
}

const LABELS: Record<CameraState, string> = {
  on: 'Camera on',
  off: 'Camera off',
  blocked: 'Camera blocked',
  not_found: 'Camera not found',
  disconnected: 'Camera disconnected',
};

export default function ProctorEyes({ camera, warning, covered, follow = false, size = 40 }: ProctorEyesProps) {
  const root = useRef<HTMLSpanElement>(null);

  const [typing, setTyping] = useState(false);
  useEffect(() => {
    if (!follow) return;
    const check = () => setTyping((document.activeElement as HTMLInputElement | null)?.type === 'password');
    document.addEventListener('focusin', check);
    document.addEventListener('focusout', check);
    return () => {
      document.removeEventListener('focusin', check);
      document.removeEventListener('focusout', check);
    };
  }, [follow]);

  const mood =
    typing || covered || camera === 'off' || camera === 'blocked' || camera === 'not_found'
      ? 'closed'
      : camera === 'disconnected'
        ? 'lost'
        : warning
          ? 'warn'
          : 'open';

  useEffect(() => {
    if (!follow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (e: PointerEvent) => {
      root.current?.querySelectorAll<HTMLElement>('.eye').forEach((eye) => {
        const r = eye.getBoundingClientRect();
        const dx = e.clientX - r.left - r.width / 2;
        const dy = e.clientY - r.top - r.height / 2;
        const d = Math.hypot(dx, dy) || 1;
        const reach = Math.min(d / 10, r.width * 0.18);
        (eye.firstElementChild as HTMLElement).style.transform = `translate(${(dx / d) * reach}px, ${(dy / d) * reach}px)`;
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [follow]);

  const label = camera ? LABELS[camera] : undefined;
  return (
    <span
      ref={root}
      className="eyes"
      data-mood={mood}
      style={{ '--s': `${size}px` } as CSSProperties}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <span className="eye"><i /></span>
      <span className="eye"><i /></span>
    </span>
  );
}

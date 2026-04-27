import { T } from './theme';
import React from 'react';

export const Card: React.FC<React.PropsWithChildren<{ style?: React.CSSProperties }>> = ({ children, style = {} }) => (
  <div style={{ background: T.cardBg, borderRadius: 12, boxShadow: T.cardShadow, padding: '1.25rem 1.5rem', ...style }}>{children}</div>
);

export const StatCard: React.FC<{ label: string; value: React.ReactNode; sub?: React.ReactNode; valueColor?: string }> = ({ label, value, sub, valueColor }) => (
  <div style={{ background: T.cardBg, borderRadius: 12, boxShadow: T.cardShadow, padding: '1.25rem 1.5rem' }}>
    <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: T.textSec, marginBottom: 10 }}>{label}</div>
    <div style={{ fontSize: 28, fontWeight: 700, color: valueColor || T.text, lineHeight: 1.1, marginBottom: 6 }}>{value}</div>
    {sub && <div style={{ fontSize: 13, color: T.textMuted }}>{sub}</div>}
  </div>
);

export const Av: React.FC<{ user: { initials: string; color: string }; size?: number }> = ({ user, size = 32 }) => (
  <div style={{ width: size, height: size, borderRadius: '50%', background: user.color + '22', border: `1.5px solid ${user.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.34, fontWeight: 600, color: user.color, flexShrink: 0 }}>
    {user.initials}
  </div>
);

export const Badge: React.FC<{ children: React.ReactNode; type?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' }> = ({ children, type = 'neutral' }) => {
  const m = {
    success: { bg: T.greenBg, c: T.green },
    warning: { bg: T.amberBg, c: T.amber },
    danger: { bg: T.redBg, c: T.red },
    info: { bg: T.blueBg, c: T.blue },
    neutral: { bg: '#edeae4', c: T.textSec },
  };
  const s = m[type] || m.neutral;
  return <span style={{ background: s.bg, color: s.c, fontSize: 11, padding: '2px 9px', borderRadius: 20, fontWeight: 600, whiteSpace: 'nowrap' }}>{children}</span>;
};

export const In: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ style = {}, ...p }) => <input style={{ background: T.inputBg, border: `1px solid ${T.inputBorder}`, borderRadius: 8, padding: '7px 11px', fontSize: 13, color: T.text, outline: 'none', ...style }} {...p} />;
export const Sel: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({ style = {}, ...p }) => <select style={{ background: T.inputBg, border: `1px solid ${T.inputBorder}`, borderRadius: 8, padding: '7px 11px', fontSize: 13, color: T.text, outline: 'none', ...style }} {...p} />;
export const Ta: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = ({ style = {}, ...p }) => <textarea style={{ background: T.inputBg, border: `1px solid ${T.inputBorder}`, borderRadius: 8, padding: '7px 11px', fontSize: 13, color: T.text, outline: 'none', resize: 'vertical', ...style }} {...p} />;

export const Btn: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  v?: 'def' | 'pri' | 'dan' | 'suc' | 'red';
  style?: React.CSSProperties;
  disabled?: boolean;
}> = ({ children, onClick, v = 'def', style = {}, disabled }) => {
  const vs = {
    def: { background: '#fff', border: `1px solid ${T.inputBorder}`, color: T.text },
    pri: { background: T.accent, border: 'none', color: '#fff' },
    dan: { background: T.redBg, border: 'none', color: T.red },
    suc: { background: T.greenBg, border: 'none', color: T.green },
    red: { background: '#c0392b', border: 'none', color: '#fff' },
  };
  return <button onClick={onClick} disabled={disabled} style={{ ...(vs[v] || vs.def), borderRadius: 8, padding: '7px 14px', fontSize: 13, fontWeight: 500, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, ...style }}>{children}</button>;
};

export const Bar: React.FC<{ value: number; max: number; color?: string; h?: number }> = ({ value, max, color = '#2d6a4f', h = 8 }) => {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return <div style={{ background: '#e8e4de', borderRadius: 4, height: h, overflow: 'hidden' }}><div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 4, transition: 'width 0.4s' }} /></div>;
};

export const PH: React.FC<{ title: string; sub?: string }> = ({ title, sub }) => (
  <div style={{ marginBottom: '2rem' }}>
    <h1 style={{ fontSize: 32, fontWeight: 700, color: T.text, margin: 0, lineHeight: 1.2, fontFamily: 'Georgia,serif' }}>{title}</h1>
    {sub && <div style={{ fontSize: 14, color: T.textSec, marginTop: 4 }}>{sub}</div>}
  </div>
);

import { useEffect, useRef, useState } from 'react';
import type { FormEvent, PointerEvent as ReactPointerEvent } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { ArrowLeft, Check, Eye, EyeOff, House, KeyRound, Leaf, Lightbulb, LoaderCircle, LockKeyhole, Mail, ShieldCheck, Sparkles, UserRound, Users } from 'lucide-react';
import { useApp } from './store';
import { navigate } from './routing';
import type { Role } from './types';
import './Auth.css';

type AuthMode = 'login' | 'register' | 'forgot';

function RoomLamp({ on, toggle }: { on: boolean; toggle: () => void }) {
  const reduced = useReducedMotion();
  const pull = useMotionValue(0);
  const rope = useTransform(pull, value => `M357 201 Q${357 + Math.min(value / 10, 5)} ${253 + value / 2} 357 ${315 + value}`);
  const activePointer = useRef<{ id: number; y: number; scale: number } | null>(null);
  const hint = useRef<HTMLSpanElement>(null);

  const returnCord = () => {
    if (reduced) pull.set(0);
    else animate(pull, 0, { type: 'spring', stiffness: 380, damping: 19, mass: 0.65 });
  };
  const start = (event: ReactPointerEvent<SVGGElement>) => {
    if (activePointer.current || event.button !== 0) return;
    const svg = event.currentTarget.ownerSVGElement;
    if (!svg) return;
    event.preventDefault();
    pull.stop();
    activePointer.current = { id: event.pointerId, y: event.clientY - pull.get() * svg.getBoundingClientRect().height / 570, scale: 570 / svg.getBoundingClientRect().height };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const move = (event: ReactPointerEvent<SVGGElement>) => {
    const active = activePointer.current;
    if (!active || active.id !== event.pointerId) return;
    const distance = Math.max(0, Math.min(95, (event.clientY - active.y) * active.scale));
    pull.set(distance);
    if (hint.current) hint.current.textContent = distance >= 35 ? 'Thả tay để bật / tắt đèn' : 'Kéo xuống thêm một chút';
  };
  const finish = (event: ReactPointerEvent<SVGGElement>, cancelled = false) => {
    if (!activePointer.current || activePointer.current.id !== event.pointerId) return;
    const shouldToggle = !cancelled && pull.get() >= 35;
    activePointer.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    returnCord();
    if (shouldToggle) toggle();
    if (hint.current) hint.current.textContent = 'Kéo nhẹ để bật đèn';
  };

  useEffect(() => () => { pull.stop(); }, [pull]);

  return <div className={`auth-lamp-room ${on ? 'is-lit' : ''}`}>
    <div className="auth-room-window" aria-hidden="true"><i /><i /></div>
    <div className="auth-room-ambient" aria-hidden="true" />
    <svg className="auth-lamp-scene" viewBox="0 0 600 570" aria-label="Một góc phòng với đèn treo có dây kéo" role="group">
      <defs>
        <linearGradient id="hien-shade" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#748a6c" /><stop offset=".46" stopColor="#465e48" /><stop offset="1" stopColor="#203b31" /></linearGradient>
        <linearGradient id="hien-shade-lit" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a2ae7e" /><stop offset=".42" stopColor="#71805a" /><stop offset="1" stopColor="#344b37" /></linearGradient>
        <linearGradient id="hien-beam" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f7cf83" stopOpacity=".38" /><stop offset=".65" stopColor="#f1c679" stopOpacity=".10" /><stop offset="1" stopColor="#efc77b" stopOpacity="0" /></linearGradient>
        <radialGradient id="hien-bulb"><stop stopColor="#fff9d8" /><stop offset=".5" stopColor="#f5ce82" /><stop offset="1" stopColor="#dda35c" /></radialGradient>
        <linearGradient id="hien-shelf" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#9a7049" stopOpacity=".12" /><stop offset=".5" stopColor="#b88e5c" stopOpacity=".7" /><stop offset="1" stopColor="#9a7049" stopOpacity=".12" /></linearGradient>
        <filter id="hien-glow"><feGaussianBlur stdDeviation="12" /></filter>
      </defs>
      <g className="auth-light-cone" aria-hidden="true"><path d="M199 199 L401 199 L565 495 L35 495 Z" fill="url(#hien-beam)" /><ellipse cx="300" cy="477" rx="210" ry="30" fill="#e9b65e" opacity=".12" filter="url(#hien-glow)" /></g>
      <path d="M300 0 V123" stroke="#9c9e89" strokeWidth="3" />
      <rect x="292" y="111" width="16" height="28" rx="5" fill="#bca77a" />
      <path className="auth-lamp-shade" d="M190 193 C199 156 225 121 270 115 Q300 108 330 115 C375 121 401 156 410 193 Z" />
      <path d="M190 193 C240 183 360 183 410 193" fill="none" stroke="#879173" strokeWidth="2" opacity=".5" />
      <ellipse className="auth-lamp-under" cx="300" cy="196" rx="110" ry="15" />
      <ellipse className="auth-lamp-bulb" cx="300" cy="195" rx="25" ry="11" fill="url(#hien-bulb)" />
      <ellipse className="auth-bulb-bloom" cx="300" cy="203" rx="73" ry="18" fill="#f8dca0" filter="url(#hien-glow)" />
      <motion.path d={rope} fill="none" stroke="#c5b88d" strokeWidth="2.2" strokeLinecap="round" />
      <motion.g className="auth-cord-control" style={{ y: pull, touchAction: 'none' }} role="button" tabIndex={0} aria-label={on ? 'Kéo dây hoặc nhấn Enter để tắt đèn' : 'Kéo dây hoặc nhấn Enter để bật đèn'} aria-pressed={on} onPointerDown={start} onPointerMove={move} onPointerUp={event => finish(event)} onPointerCancel={event => finish(event, true)} onLostPointerCapture={event => finish(event, true)} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); if (!event.repeat) toggle(); } }}>
        <rect className="auth-cord-focus" x="303" y="262" width="108" height="108" rx="40" fill="transparent" />
        <ellipse className="auth-cord-knob" cx="357" cy="316" rx="8" ry="13" fill="#cbb789" />
        <ellipse cx="355" cy="312" rx="2" ry="6" fill="#ecddba" opacity=".65" />
        <path className="auth-cord-guide" d="M357 350v15m-5-5 5 5 5-5" stroke="#e9b65e" fill="none" strokeWidth="1.4" strokeLinecap="round" />
      </motion.g>
      <g className="auth-room-objects" aria-hidden="true">
        <rect x="74" y="466" width="452" height="8" rx="4" fill="url(#hien-shelf)" />
        <path d="M75 476 H525" stroke="#847051" opacity=".28" />
        <path d="M102 464 L94 422 H144 L137 464 Q119 471 102 464" fill="#99775b" />
        <ellipse cx="119" cy="422" rx="25" ry="5" fill="#5f5342" />
        <path d="M119 423 Q119 375 101 358 M119 405 Q144 380 146 354 M119 393 Q107 364 120 338" fill="none" stroke="#6b865c" strokeWidth="3" />
        <path d="M101 361 Q75 359 77 337 Q100 334 101 361 M146 357 Q127 337 145 321 Q162 338 146 357 M120 342 Q105 322 123 310 Q139 330 120 342 M119 394 Q95 397 91 377 Q112 367 119 394 M130 390 Q148 365 163 376 Q156 398 130 390" fill="#6f8962" />
        <rect x="381" y="448" width="100" height="17" rx="2" fill="#9b7356" /><rect x="391" y="450" width="88" height="12" rx="1" fill="#c9bda2" /><rect x="390" y="434" width="82" height="13" rx="2" fill="#5b7862" /><path d="M398 438h68M398 442h68" stroke="#c2b79b" opacity=".5" />
        <path d="M270 466 L275 442 H318 L325 466" fill="#8b7c58" /><ellipse cx="296" cy="441" rx="21" ry="4" fill="#b4a17b" /><path d="M319 446 Q341 443 337 457 Q332 465 323 461" fill="none" stroke="#8b7c58" strokeWidth="4" />
        <path className="auth-mug-steam" d="M293 427 Q285 419 294 412 M304 424 Q297 416 306 409" fill="none" stroke="#e9ce9c" strokeWidth="1.5" opacity=".45" />
      </g>
    </svg>
    <div className="auth-lamp-hint"><span className={`auth-lamp-dot ${on ? 'on' : ''}`} /><span ref={hint}>{on ? 'Một chút sáng, một chút an yên' : 'Kéo nhẹ để bật đèn'}</span></div>
  </div>;
}

export default function Auth({ mode }: { mode: AuthMode }) {
  const { login, notify, setProfile } = useApp();
  const reduced = useReducedMotion();
  const [on, setOn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const busyRef = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => { setErrors({}); setSent(false); }, [mode]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const toggle = () => setOn(value => !value);
  const enterDemo = (role: Role) => {
    if (busyRef.current) return;
    login(role, remember);
    const next = sessionStorage.getItem('hien-return');
    sessionStorage.removeItem('hien-return');
    navigate(next?.startsWith('/') && !next.startsWith('//') ? next : role === 'owner' ? '/owner' : role === 'admin' ? '/admin' : '/tenant/saved');
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (busyRef.current) return;
    const nextErrors: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = 'Nhập địa chỉ email hợp lệ nhé.';
    if (mode !== 'forgot' && password.length < 6) nextErrors.password = 'Mật khẩu cần ít nhất 6 ký tự.';
    if (mode === 'register' && name.trim().length < 2) nextErrors.name = 'Cho Hiên biết tên của bạn nhé.';
    if (mode === 'register' && confirm !== password) nextErrors.confirm = 'Hai mật khẩu chưa trùng nhau.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    busyRef.current = true;
    setBusy(true);
    timer.current = setTimeout(() => {
      busyRef.current = false;
      setBusy(false);
      if (mode === 'forgot') { setSent(true); notify('Đã mô phỏng yêu cầu khôi phục. Không có email thật được gửi.', 'info'); }
      else { if (mode === 'register') setProfile(profile => ({ ...profile, name: name.trim(), email: email.trim() })); notify(mode === 'register' ? 'Chào mừng bạn đến với Hiên Nhà. Đây là tài khoản trải nghiệm.' : 'Chào bạn, về nhà thôi!', 'success'); enterDemo('tenant'); }
    }, 420);
  };

  return <main className={`auth-screen ${on ? 'auth-screen-lit' : ''}`}>
    <div className="auth-ambient-bloom" aria-hidden="true" />
    <header className="auth-header"><a href="#/" className="auth-brand" aria-label="Hiên Nhà, về trang chủ"><span className="auth-brand-mark"><House size={23} strokeWidth={1.55} /><i /></span><span>hiên nhà<span className="auth-brand-period">.</span></span></a><a className="auth-back" href="#/"><ArrowLeft size={17} /><span>Trở về trang chủ</span></a></header>
    <div className="auth-layout">
      <section className="auth-story" aria-labelledby="auth-story-title">
        <span className="auth-story-kicker"><Leaf size={15} /> Một nơi ở. Một khởi đầu.</span>
        <h1 id="auth-story-title">Bật một chút sáng.<br /><span>Thấy một chốn về.</span></h1>
        <p>Đôi khi, một căn phòng vừa vặn<br className="auth-desktop-break" /> là khởi đầu của những ngày thật vui.</p>
        <RoomLamp on={on} toggle={toggle} />
        <div className="auth-story-foot"><span className="auth-small-sun">✳</span> Từ một căn phòng, thành một mái nhà.</div>
      </section>
      <section className="auth-form-zone" aria-label="Tài khoản Hiên Nhà">
        <div className={`auth-off-message ${on ? 'is-hidden' : ''}`} aria-hidden={on} inert={on}>
          <div className="auth-off-symbol"><Lightbulb size={32} strokeWidth={1.15} /></div>
          <p className="auth-greeting">CHÀO BẠN MỚI,</p>
          <h2>Nhà đang đợi.<br />Đèn chưa bật thôi.</h2>
          <p>Kéo nhẹ sợi dây bên cạnh để thắp sáng<br className="auth-desktop-break" /> góc nhỏ này. Chúng mình bắt đầu nhé?</p>
          <button className="auth-open-btn" onClick={() => setOn(true)}><Lightbulb size={17} /> Mở đăng nhập</button>
          <span className="auth-keyboard-note">Bạn cũng có thể chạm hoặc nhấn Enter trên dây đèn.</span>
        </div>
        <motion.div className="auth-form-panel" inert={!on} aria-hidden={!on} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 18, visibility: on ? 'visible' : 'hidden' }} transition={{ opacity: { duration: reduced ? 0 : 0.42, delay: on && !reduced ? 0.16 : 0 }, y: { duration: reduced ? 0 : 0.5, ease: [0.23, 1, 0.32, 1] }, visibility: { delay: on ? 0 : reduced ? 0 : 0.42 } }}>
          <span className="auth-panel-icon">{mode === 'forgot' ? <KeyRound size={21} /> : <Sparkles size={21} />}</span>
          <p className="auth-greeting">HIÊN NHÀ CHÀO BẠN</p>
          <h2>{mode === 'register' ? 'Một khởi đầu mới.' : mode === 'forgot' ? 'Tìm lại chìa khóa.' : 'Chào bạn, về nhà thôi.'}</h2>
          <p className="auth-form-subtitle">{mode === 'register' ? 'Tạo một góc nhỏ của riêng bạn tại Hiên Nhà.' : mode === 'forgot' ? 'Đừng lo, đôi khi ai cũng để quên chìa khóa mà.' : 'Căn phòng bạn thích đang ở rất gần.'}</p>
          {sent ? <div className="auth-reset-success" role="status"><span><Check size={23} /></span><h3>Đã ghi nhận yêu cầu mẫu</h3><p>Đây là giao diện trải nghiệm. Không có email thật được gửi đến <strong>{email}</strong>.</p><button className="auth-submit" onClick={() => navigate('/login')}>Về đăng nhập</button></div> : <form onSubmit={submit} noValidate>
            {mode === 'register' && <div className="auth-field"><label htmlFor="auth-name">Tên của bạn</label><div className={`auth-input-wrap ${errors.name ? 'has-error' : ''}`}><UserRound size={17} /><input id="auth-name" name="name" autoComplete="name" placeholder="Hiên nên gọi bạn là…" value={name} onChange={event => setName(event.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'auth-name-error' : undefined} /></div>{errors.name && <small id="auth-name-error" className="auth-error">{errors.name}</small>}</div>}
            <div className="auth-field"><label htmlFor="auth-email">Email</label><div className={`auth-input-wrap ${errors.email ? 'has-error' : ''}`}><Mail size={17} /><input id="auth-email" name="email" type="email" autoComplete="email" placeholder="ban@email.com" value={email} onChange={event => setEmail(event.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'auth-email-error' : undefined} /></div>{errors.email && <small id="auth-email-error" className="auth-error">{errors.email}</small>}</div>
            {mode !== 'forgot' && <div className="auth-field"><label htmlFor="auth-password">Mật khẩu</label><div className={`auth-input-wrap ${errors.password ? 'has-error' : ''}`}><LockKeyhole size={17} /><input id="auth-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete={mode === 'register' ? 'new-password' : 'current-password'} placeholder="Ít nhất 6 ký tự" value={password} onChange={event => setPassword(event.target.value)} aria-invalid={!!errors.password} aria-describedby={errors.password ? 'auth-password-error' : undefined} /><button className="auth-password-toggle" type="button" aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} onClick={() => setShowPassword(value => !value)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>{errors.password && <small id="auth-password-error" className="auth-error">{errors.password}</small>}</div>}
            {mode === 'register' && <div className="auth-field"><label htmlFor="auth-confirm">Nhập lại mật khẩu</label><div className={`auth-input-wrap ${errors.confirm ? 'has-error' : ''}`}><LockKeyhole size={17} /><input id="auth-confirm" name="confirm-password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Nhập lại mật khẩu của bạn" value={confirm} onChange={event => setConfirm(event.target.value)} aria-invalid={!!errors.confirm} aria-describedby={errors.confirm ? 'auth-confirm-error' : undefined} /></div>{errors.confirm && <small id="auth-confirm-error" className="auth-error">{errors.confirm}</small>}</div>}
            {mode === 'login' && <div className="auth-form-options"><label><input type="checkbox" checked={remember} onChange={event => setRemember(event.target.checked)} /> Nhớ phiên trải nghiệm</label><a href="#/forgot">Quên mật khẩu?</a></div>}
            <button className="auth-submit" type="submit" disabled={busy}>{busy ? <><LoaderCircle size={18} className="auth-spinner" /> Đang mở cửa…</> : mode === 'register' ? 'Tạo tài khoản trải nghiệm' : mode === 'forgot' ? 'Mô phỏng khôi phục mật khẩu' : 'Đăng nhập'}</button>
          </form>}
          <p className="auth-switch-mode">{mode === 'register' ? <>Đã có một góc ở Hiên? <a href="#/login">Đăng nhập</a></> : mode === 'forgot' ? <a href="#/login">Nhớ ra rồi? Quay lại đăng nhập</a> : <>Lần đầu ghé Hiên? <a href="#/register">Tạo tài khoản</a></>}</p>
          {mode !== 'forgot' && <><div className="auth-demo-divider"><span />Trải nghiệm không cần tài khoản<span /></div><div className="auth-demo-roles"><button onClick={() => enterDemo('tenant')}><UserRound size={17} /><span>Tìm phòng</span></button><button onClick={() => enterDemo('owner')}><House size={17} /><span>Chủ trọ</span></button><button onClick={() => enterDemo('admin')}><ShieldCheck size={17} /><span>Quản trị</span></button></div><p className="auth-demo-note"><Users size={12} /> Chế độ trải nghiệm · Dữ liệu mẫu</p></>}
        </motion.div>
      </section>
    </div>
    <footer className="auth-footer"><span>© 2026 Hiên Nhà</span><span>Mỗi căn phòng, một câu chuyện.</span><button onClick={() => { if (on) setOn(false); else setOn(true); }} aria-pressed={on}><Lightbulb size={14} /> {on ? 'Tắt đèn' : 'Bật đèn'}</button></footer>
  </main>;
}

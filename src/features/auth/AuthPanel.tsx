import { useEffect, useState, type FormEvent } from 'react';
import { supabase, supabaseConfigured } from '../../services/cloud/supabase';

export function AuthPanel({ onAuthenticated }: { onAuthenticated?: () => void }) {
  const [mode, setMode] = useState<'login' | 'register' | 'recover'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState<any>(null);
  const [message, setMessage] = useState('');
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(result => setUser(result.data.session?.user ?? null));
    const result = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session && onAuthenticated) onAuthenticated();
    });
    return () => result.data.subscription.unsubscribe();
  }, [onAuthenticated]);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setMessage('Cloud belum dikonfigurasi. Supabase URL dan anon key belum tersedia.');
      return;
    }
    setMessage('Memproses...');
    try {
      if (mode === 'recover') {
        const result = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/' });
        if (result.error) throw result.error;
        setMessage('Tautan pemulihan telah dikirim jika akun terdaftar.');
      } else if (mode === 'register') {
        const result = await supabase.auth.signUp({ email, password });
        if (result.error) throw result.error;
        setMessage('Registrasi berhasil. Periksa email jika verifikasi perlu diselesaikan.');
      } else {
        const result = await supabase.auth.signInWithPassword({ email, password });
        if (result.error) throw result.error;
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Autentikasi gagal.');
    }
  };
  const logout = async () => {
    if (supabase) await supabase.auth.signOut();
    setUser(null);
  };
  if (!supabaseConfigured)
    return (
      <section className="auth-panel">
        <b>Cloud belum terhubung</b>
        <p>Untuk sinkronisasi lintas perangkat, konfigurasi Supabase diperlukan.</p>
        <small>Data lokal tetap dapat digunakan.</small>
      </section>
    );
  if (user)
    return (
      <section className="auth-panel">
        <b>{user.email}</b>
        <p>Terhubung ke akun DittoLearning.</p>
        <button className="secondary" onClick={logout}>
          Keluar
        </button>
      </section>
    );
  return (
    <section className="auth-panel">
      <div className="auth-tabs">
        <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>
          Masuk
        </button>
        <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>
          Daftar
        </button>
      </div>
      {mode === 'recover' ? <h3>Pemulihan kata sandi</h3> : <h3>{mode === 'register' ? 'Buat akun' : 'Masuk ke akun'}</h3>}
      <form className="form" onSubmit={submit}>
        <label>
          Email
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} />
        </label>
        {mode !== 'recover' && (
          <label>
            Kata sandi
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </label>
        )}
        <button className="primary" type="submit">
          {mode === 'recover' ? 'Kirim tautan pemulihan' : mode === 'register' ? 'Daftar' : 'Masuk'}
        </button>
      </form>
      {mode !== 'recover' && (
        <button className="text-btn" onClick={() => setMode('recover')}>
          Lupa kata sandi?
        </button>
      )}
      <p className="settings-message">{message}</p>
    </section>
  );
}

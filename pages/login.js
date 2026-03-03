import { useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '../lib/supabaseClient';

export default function Login({ fadeOut }) {
  const router = useRouter();
  const [modo, setModo]         = useState('login');
  const [nombre, setNombre]     = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async () => {
    setError('');
    if (!nombre.trim() || !password.trim()) { setError('Completa todos los campos.'); return; }
    setCargando(true);
    if (fadeOut) fadeOut(1000);

    if (modo === 'registro') {
      const { data: existe } = await supabase.from('usuarios').select('id').eq('nombre', nombre.trim()).single();
      if (existe) { setError('Ese nombre de usuario ya está en uso.'); setCargando(false); return; }
      const { data, error: errInsert } = await supabase.from('usuarios').insert([{ nombre: nombre.trim(), password: password.trim() }]).select().single();
      if (errInsert) { setError('Error al crear el usuario.'); setCargando(false); return; }
      localStorage.setItem('usuario', JSON.stringify({ id: data.id, nombre: data.nombre }));
      setTimeout(() => router.push('/'), 600);
    } else {
      const { data, error: errLogin } = await supabase.from('usuarios').select('id, nombre').eq('nombre', nombre.trim()).eq('password', password.trim()).single();
      if (errLogin || !data) { setError('Usuario o contraseña incorrectos.'); setCargando(false); return; }
      localStorage.setItem('usuario', JSON.stringify({ id: data.id, nombre: data.nombre }));
      setTimeout(() => router.push('/'), 600);
    }
    setCargando(false);
  };

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .login-card { animation: fadeInUp 0.5s ease both; }
        .input-field {
          width: 100%; background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.12); color: white;
          padding: 14px 16px; font-size: 13px; font-weight: 600;
          letter-spacing: 2px; outline: none; transition: border-color 0.3s ease;
          box-sizing: border-box;
        }
        .input-field::placeholder { color: #444; letter-spacing: 2px; }
        .input-field:focus { border-color: #034ea2; }
        .tab-btn {
          flex: 1; padding: 12px; background: transparent; border: none;
          color: #555; font-size: 11px; font-weight: 900; letter-spacing: 4px;
          text-transform: uppercase; cursor: pointer;
          border-bottom: 2px solid transparent; transition: all 0.3s ease;
        }
        .tab-btn.activo { color: white; border-bottom-color: #034ea2; }
        .tab-btn:hover { color: #fff; }
      `}</style>

      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '20px' }}>
        <div className="bg-animation" />
        {[10,30,50,70,90].map((pos, i) => (
          <div key={i} className="discipline-line" style={{ left: `${pos}%`, animationDelay: `${i*2}s` }} />
        ))}

        <div className="login-card" style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '400px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <p style={{ fontSize: '10px', letterSpacing: '15px', textTransform: 'uppercase', opacity: 0.4, marginBottom: '12px' }}>BIENVENIDO A</p>
            <h1 className="hero-title" style={{ fontSize: '4rem' }}>LAS FIJAS</h1>
            <div style={{ width: '60px', height: '1px', background: '#034ea2', margin: '16px auto', opacity: 0.7 }} />
          </div>

          <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '32px' }}>
            <button className={`tab-btn${modo === 'login' ? ' activo' : ''}`} onClick={() => { setModo('login'); setError(''); }}>INGRESAR</button>
            <button className={`tab-btn${modo === 'registro' ? ' activo' : ''}`} onClick={() => { setModo('registro'); setError(''); }}>REGISTRARSE</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <p style={{ fontSize: '9px', letterSpacing: '3px', textTransform: 'uppercase', color: '#555', marginBottom: '6px' }}>NOMBRE DE USUARIO</p>
              <input className="input-field" placeholder="TU NOMBRE" value={nombre} onChange={e => setNombre(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
            </div>
            <div>
              <p style={{ fontSize: '9px', letterSpacing: '3px', textTransform: 'uppercase', color: '#555', marginBottom: '6px' }}>CONTRASEÑA</p>
              <input className="input-field" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
            </div>
            {error && <p style={{ fontSize: '11px', color: '#ef4444', letterSpacing: '1px', marginTop: '4px' }}>⚠ {error}</p>}
            <button className="btn-rectangular" style={{ width: '100%', marginTop: '8px', opacity: cargando ? 0.6 : 1 }} onClick={handleSubmit} disabled={cargando}>
              {cargando ? 'CARGANDO...' : modo === 'login' ? 'ENTRAR' : 'CREAR CUENTA'}
            </button>
          </div>

          <p className="tigre-text" style={{ marginTop: '40px', fontSize: '12px' }}>Examen solo para tigres</p>
        </div>
      </div>
    </>
  );
}
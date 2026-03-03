import '../styles/globals.css';
import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/router';

export default function MyApp({ Component, pageProps }) {
  const router                = useRouter();
  const [usuario, setUsuario] = useState(null);
  const [listo, setListo]     = useState(false);
  const audioRef              = useRef(null);
  const fadingRef             = useRef(false);

  // ── AUDIO GLOBAL ────────────────────────────────────────────────────
  useEffect(() => {
    const audio  = new Audio('/musica/fondo.mp3');
    audio.loop   = true;
    audio.volume = 0;
    audioRef.current = audio;

    const iniciar = () => {
      audio.play().catch(() => {});
      fadeIn(audio, 0, 0.6, 3000);
      window.removeEventListener('mousemove', iniciar);
      window.removeEventListener('click', iniciar);
    };
    window.addEventListener('mousemove', iniciar);
    window.addEventListener('click', iniciar);

    return () => {
      window.removeEventListener('mousemove', iniciar);
      window.removeEventListener('click', iniciar);
      audio.pause();
    };
  }, []);

  // Fade out solo en páginas que NO son login ni index
  useEffect(() => {
    const paginasConMusica = ['/', '/login'];
    if (!paginasConMusica.includes(router.pathname)) {
      // Fade out suave al entrar a examen/curso
      if (audioRef.current && !fadingRef.current) {
        fadingRef.current = true;
        fadeOutGlobal(audioRef.current, 1500, () => { fadingRef.current = false; });
      }
    } else {
      // Volver a páginas con música — fade in de nuevo
      if (audioRef.current) {
        audioRef.current.play().catch(() => {});
        fadeIn(audioRef.current, audioRef.current.volume, 0.6, 2000);
      }
    }
  }, [router.pathname]);

  // ── AUTH ────────────────────────────────────────────────────────────
  useEffect(() => {
    const data = localStorage.getItem('usuario');
    if (data) {
      setUsuario(JSON.parse(data));
    } else if (router.pathname !== '/login') {
      router.push('/login');
    }
    setListo(true);
  }, [router.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('usuario');
    localStorage.removeItem('historialExamenes');
    setUsuario(null);
    router.push('/login');
  };

  if (!listo) return null;

  // Pasar fadeOut a las páginas hijas para que lo usen al hacer click
  const fadeOutFn = (ms = 1200) => {
    if (audioRef.current) fadeOutGlobal(audioRef.current, ms);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {usuario && router.pathname !== '/login' && (
        <nav style={{
          padding: '16px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          flexShrink: 0,
        }}>
          <span style={{ fontWeight: '800', letterSpacing: '-1px' }}>LAS FIJAS</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <span style={{ fontSize: '11px', color: '#034ea2', fontWeight: '900', letterSpacing: '2px', textTransform: 'uppercase' }}>
              {usuario.nombre}
            </span>
            <button
              onClick={handleLogout}
              style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', color: '#444', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.3s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = '#444'}
            >
              SALIR
            </button>
          </div>
        </nav>
      )}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Component {...pageProps} usuario={usuario} fadeOut={fadeOutFn} />
      </div>
    </div>
  );
}

// ── HELPERS ───────────────────────────────────────────────────────────
function fadeIn(audio, from, to, duracionMs) {
  audio.volume = from;
  const pasos      = 60;
  const intervalo  = duracionMs / pasos;
  const incremento = (to - from) / pasos;
  let paso = 0;
  const timer = setInterval(() => {
    paso++;
    audio.volume = Math.min(to, from + incremento * paso);
    if (paso >= pasos) clearInterval(timer);
  }, intervalo);
}

function fadeOutGlobal(audio, duracionMs = 1200, onDone) {
  const from       = audio.volume;
  const pasos      = 40;
  const intervalo  = duracionMs / pasos;
  const decremento = from / pasos;
  let paso = 0;
  const timer = setInterval(() => {
    paso++;
    audio.volume = Math.max(0, from - decremento * paso);
    if (paso >= pasos) {
      clearInterval(timer);
      if (onDone) onDone();
    }
  }, intervalo);
}
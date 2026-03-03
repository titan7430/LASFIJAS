import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

const cursos = [
  'ALGEBRA', 'ARITMETICA', 'TRIGONOMETRIA', 'GEOMETRIA',
  'FISICA', 'QUIMICA', 'RV', 'RM'
];

export default function Home({ fadeOut }) {
  const router = useRouter();
  const [totalExamenes, setTotalExamenes] = useState(0);
  const [clickado, setClickado]           = useState(null);
  const [mostrar, setMostrar]             = useState(false);

  useEffect(() => {
    try {
      const guardado = localStorage.getItem('historialExamenes');
      if (guardado) setTotalExamenes(JSON.parse(guardado).length);
    } catch { /* vacío */ }
    setTimeout(() => setMostrar(true), 100);
  }, []);

  const handleCursoClick = (e, curso) => {
    e.preventDefault();
    setClickado(curso);
    if (fadeOut) fadeOut(800);
    setTimeout(() => router.push(`/curso/${curso}`), 600);
  };

  const handleExamenClick = (e) => {
    e.preventDefault();
    if (fadeOut) fadeOut(800);
    setTimeout(() => router.push('/examen'), 500);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;900&display=swap');

        .titulo-lasfijas {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(5rem, 16vw, 12rem);
          letter-spacing: 8px;
          line-height: 1;
          margin: 0;
          background: linear-gradient(135deg, #ffffff 0%, #a0a0a0 40%, #ffffff 60%, #505050 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          opacity: 0;
          transform: translateY(50px) scale(0.94);
          transition: opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 1.2s cubic-bezier(0.16, 1, 0.3, 1),
                      filter 1.2s ease;
          filter: blur(8px);
        }
        .titulo-lasfijas.visible {
          opacity: 1;
          transform: translateY(0) scale(1);
          filter: blur(0px);
          animation: shimmer 6s linear 1.5s infinite;
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        .fade-item {
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .fade-item.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .linea-div {
          opacity: 0;
          transform: scaleX(0);
          transform-origin: center;
          transition: opacity 0.6s ease, transform 0.7s cubic-bezier(0.16,1,0.3,1);
        }
        .linea-div.visible { opacity: 0.7; transform: scaleX(1); }

        @keyframes flashBorder {
          0%   { border-color: rgba(255,255,255,0.1); background: transparent; }
          30%  { border-color: #034ea2; background: rgba(3,78,162,0.25); }
          60%  { border-color: #4da3ff; background: rgba(3,78,162,0.15); }
          100% { border-color: #034ea2; background: rgba(3,78,162,0.1); }
        }
        .curso-card {
          border: 1px solid rgba(255,255,255,0.1);
          padding: 18px 8px; text-align: center; cursor: pointer;
          transition: border-color 0.3s ease, background 0.3s ease, transform 0.25s ease, box-shadow 0.3s ease;
          text-decoration: none; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 6px;
        }
        .curso-card:hover {
          border-color: #034ea2; background: rgba(3,78,162,0.1);
          transform: translateY(-4px) scale(1.02); box-shadow: 0 8px 24px rgba(3,78,162,0.3);
        }
        .curso-card.clickado { animation: flashBorder 0.5s ease forwards; }
        .curso-nombre {
          font-size: 10px; font-weight: 900; letter-spacing: 2px;
          text-transform: uppercase; color: white; opacity: 0.65;
          transition: opacity 0.3s ease, color 0.3s ease;
          font-family: 'Outfit', sans-serif;
        }
        .curso-card:hover .curso-nombre,
        .curso-card.clickado .curso-nombre { opacity: 1; color: #4da3ff; }
        .curso-flecha {
          font-size: 10px; color: #034ea2; opacity: 0;
          transform: translateX(-6px);
          transition: opacity 0.3s ease, transform 0.3s ease;
        }
        .curso-card:hover .curso-flecha,
        .curso-card.clickado .curso-flecha { opacity: 1; transform: translateX(0); }
      `}</style>

      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: '24px 20px', textAlign: 'center' }}>
        <div className="bg-animation" />
        {[10, 30, 50, 70, 90].map((pos, i) => (
          <div key={i} className="discipline-line" style={{ left: `${pos}%`, animationDelay: `${i * 2}s` }} />
        ))}

        <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0' }}>

          {/* Subtítulo arriba */}
          <p className={`fade-item${mostrar ? ' visible' : ''}`}
            style={{ fontSize: '10px', letterSpacing: '15px', textTransform: 'uppercase', opacity: mostrar ? 0.4 : 0, fontFamily: 'Outfit, sans-serif', marginBottom: '8px', transitionDelay: '0.2s' }}>
            CREADO POR JESUS
          </p>

          {/* TÍTULO */}
          <h1 className={`titulo-lasfijas${mostrar ? ' visible' : ''}`}>
            LAS FIJAS
          </h1>

          {/* Línea */}
          <div className={`linea-div${mostrar ? ' visible' : ''}`}
            style={{ width: '60px', height: '1px', background: '#034ea2', margin: '16px auto', transitionDelay: '1.0s' }} />

          {/* Subtítulos */}
          <p className={`fade-item${mostrar ? ' visible' : ''}`}
            style={{ fontSize: '11px', letterSpacing: '6px', textTransform: 'uppercase', opacity: mostrar ? 0.3 : 0, marginBottom: '4px', fontFamily: 'Outfit, sans-serif', transitionDelay: '1.2s' }}>
            Sistema de exámenes aleatorios
          </p>
          <p className={`fade-item${mostrar ? ' visible' : ''}`}
            style={{ fontSize: '10px', letterSpacing: '3px', textTransform: 'uppercase', opacity: mostrar ? 0.2 : 0, marginBottom: '28px', fontFamily: 'Outfit, sans-serif', transitionDelay: '1.3s' }}>
            Haz click en un curso para ver su valotario
          </p>

          {/* Cursos */}
          <div className={`fade-item${mostrar ? ' visible' : ''}`}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', width: '100%', marginBottom: '24px', transitionDelay: '1.5s' }}>
            {cursos.map((curso) => (
              <a key={curso} href={`/curso/${curso}`}
                className={`curso-card${clickado === curso ? ' clickado' : ''}`}
                onClick={(e) => handleCursoClick(e, curso)}
              >
                <span className="curso-nombre">{curso}</span>
                <span className="curso-flecha">→</span>
              </a>
            ))}
          </div>

          {/* Botones */}
          <div className={`fade-item${mostrar ? ' visible' : ''}`}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', width: '100%', maxWidth: '360px', transitionDelay: '1.7s' }}>
            <a href="/examen" style={{ width: '100%' }} onClick={handleExamenClick}>
              <button className="btn-rectangular" style={{ width: '100%', fontFamily: 'Outfit, sans-serif' }}>
                DAR EXAMEN ALEATORIO
              </button>
            </a>
            <button
              style={{ width: '100%', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '18px 40px', fontSize: '13px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.3s ease', fontFamily: 'Outfit, sans-serif' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#034ea2'; e.currentTarget.style.color = '#4da3ff'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = 'white'; }}
              onClick={() => { if (fadeOut) fadeOut(800); setTimeout(() => router.push('/examen'), 500); sessionStorage.setItem('abrirHistorial', 'true'); }}
            >
              VER HISTORIAL
              {totalExamenes > 0 && <span style={{ marginLeft: '12px', color: '#034ea2', fontSize: '11px' }}>({totalExamenes})</span>}
            </button>
          </div>

          {/* Pie */}
          <div className={`fade-item${mostrar ? ' visible' : ''}`} style={{ transitionDelay: '2.0s' }}>
            <p className="tigre-text" style={{ marginTop: '24px', fontFamily: 'Outfit, sans-serif' }}>Examen solo para tigres</p>
            <p style={{ fontSize: '9px', letterSpacing: '8px', textTransform: 'uppercase', opacity: 0.2, marginTop: '8px', fontFamily: 'Outfit, sans-serif' }}>V.2.0.26</p>
          </div>

        </div>
      </div>
    </>
  );
}
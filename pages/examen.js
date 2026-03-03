import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '../lib/supabaseClient';

const baseDeDatos = {
  ALGEBRA:       ["a1.png","a2.png","a3.png","a4.png","a5.png"],
  ARITMETICA:    ["ar1.png","ar2.png","ar3.png","ar4.png","ar5.png"],
  TRIGONOMETRIA: ["t1.png","t2.png","t3.png","t4.png","t5.png"],
  GEOMETRIA:     ["g1.png","g2.png","g3.png","g4.png","g5.png"],
  FISICA:        ["f1.png","f2.png","f3.png","f4.png","f5.png"],
  QUIMICA:       ["q1.png","q2.png","q3.png","q4.png","q5.png"],
  RV:            ["rv1.png","rv2.png","rv3.png","rv4.png","rv5.png"],
  RM:            ["rm1.png","rm2.png","rm3.png","rm4.png","rm5.png"],
};

const FRASES = [
  { texto: "Mientras otros dudan, tú ya tienes la respuesta.", tipo: "EGO" },
  { texto: "No todos pueden resolver esto. Tú sí.", tipo: "EGO" },
  { texto: "Eres de los pocos que realmente entiende, no de los que copian.", tipo: "EGO" },
  { texto: "Tu cerebro es tu mejor activo. Cuídalo, entrénalo, úsalo.", tipo: "EGO" },
  { texto: "El que estudia estas hojas ya va adelante de la mitad.", tipo: "EGO" },
  { texto: "No necesitas suerte cuando tienes preparación.", tipo: "EGO" },
  { texto: "Los demás memorizan. Tú entiendes. Esa es la diferencia.", tipo: "EGO" },
  { texto: "Eres exactamente el tipo de estudiante que los profesores no olvidan.", tipo: "EGO" },
  { texto: "Cuando entras al examen preparado, no hay sorpresas — solo confirmaciones.", tipo: "EGO" },
  { texto: "Tu nivel no se discute, se demuestra en cada hoja.", tipo: "EGO" },
  { texto: "No compitas con nadie. Cuando te prepares bien, ellos van a competir contigo.", tipo: "EGO" },
  { texto: "El examen no te evalúa a ti. Tú evalúas al examen.", tipo: "EGO" },
  { texto: "Cada problema que resuelves hoy es una trampa menos en el examen.", tipo: "MOTIVACIÓN" },
  { texto: "Estudiar hoy es invertir en la versión de ti que gana.", tipo: "MOTIVACIÓN" },
  { texto: "La diferencia entre aprobar y destacar está en estas hojas.", tipo: "MOTIVACIÓN" },
  { texto: "Un día más de práctica es un día menos de incertidumbre.", tipo: "MOTIVACIÓN" },
  { texto: "No estudias para el profesor. Estudias para el que quieres ser.", tipo: "MOTIVACIÓN" },
  { texto: "Cada hoja que repasas cierra una puerta al error.", tipo: "MOTIVACIÓN" },
  { texto: "El que practica en silencio habla con resultados.", tipo: "MOTIVACIÓN" },
  { texto: "No necesitas entender todo de una vez. Solo necesitas no rendirte.", tipo: "MOTIVACIÓN" },
  { texto: "El conocimiento que tienes hoy nadie te lo puede quitar.", tipo: "MOTIVACIÓN" },
  { texto: "Una hora de estudio enfocado vale más que diez de distracción.", tipo: "MOTIVACIÓN" },
  { texto: "Confunde al miedo con preparación hasta que desaparezca.", tipo: "MOTIVACIÓN" },
  { texto: "El esfuerzo de hoy es el resultado que verás en el papel.", tipo: "MOTIVACIÓN" },
  { texto: "Los que llegan lejos no son los más listos — son los más constantes.", tipo: "MENTALIDAD" },
  { texto: "Entender un concepto difícil es una de las mejores sensaciones del mundo.", tipo: "MENTALIDAD" },
  { texto: "El que revisa sus errores crece. El que los ignora los repite.", tipo: "MENTALIDAD" },
  { texto: "No hay pregunta tonta. Hay preguntas que otros tienen miedo de hacer.", tipo: "MENTALIDAD" },
  { texto: "Cada tema que dominas es un arma que llevas al examen.", tipo: "MENTALIDAD" },
  { texto: "El conocimiento es la única cosa que nadie puede robarte.", tipo: "MENTALIDAD" },
  { texto: "Estudiar es el acto más rebelde contra la mediocridad.", tipo: "MENTALIDAD" },
  { texto: "Las fijas no se aprenden de memoria. Se dominan con práctica.", tipo: "MENTALIDAD" },
  { texto: "Hoy puede que no entiendas todo. Mañana recordarás que lo intentaste.", tipo: "MENTALIDAD" },
  { texto: "El examen solo muestra lo que ya eres. Sé bueno antes de entrar.", tipo: "MENTALIDAD" },
];

const TIPO_COLOR = {
  EGO:        '#f59e0b',
  MOTIVACIÓN: '#034ea2',
  MENTALIDAD: '#6366f1',
};

function generarProblemas() {
  const todos = [];
  Object.keys(baseDeDatos).forEach(curso => {
    baseDeDatos[curso].forEach(img => {
      todos.push({ materia: curso, ruta: `/CURSOS/${curso}/${img}`, id: `${curso}-${img}` });
    });
  });
  return todos.sort(() => 0.5 - Math.random()).slice(0, 8);
}

export default function Examen({ usuario }) {
  const [hojaExamen, setHojaExamen]   = useState([]);
  const [historial, setHistorial]     = useState([]);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [frase, setFrase]             = useState(null);

  const lineas = [5, 15, 25, 35, 50, 65, 75, 85, 95];

  // Cargar historial del usuario desde Supabase
  useEffect(() => {
    setHojaExamen(generarProblemas());
    setFrase(FRASES[Math.floor(Math.random() * FRASES.length)]);
    if (usuario) cargarHistorial();
  }, [usuario]);

  const cargarHistorial = async () => {
    const { data } = await supabase
      .from('historial')
      .select('*')
      .eq('usuario_id', usuario.id)
      .order('created_at', { ascending: false })
      .limit(10);
    if (data) setHistorial(data);
  };

  const handleNuevoExamen = async () => {
    // Guardar examen actual en Supabase
    if (hojaExamen.length > 0 && usuario) {
      const fecha = new Date().toLocaleString('es-PE', { day:'2-digit', month:'2-digit', hour:'2-digit', minute:'2-digit' });
      await supabase.from('historial').insert([{
        usuario_id: usuario.id,
        fecha,
        datos: hojaExamen,
      }]);
      await cargarHistorial();
    }
    setHojaExamen(generarProblemas());
    setFrase(FRASES[Math.floor(Math.random() * FRASES.length)]);
  };

  const handleLimpiar = async () => {
    if (usuario) {
      await supabase.from('historial').delete().eq('usuario_id', usuario.id);
    }
    setHistorial([]);
  };

  const color = frase ? TIPO_COLOR[frase.tipo] : '#034ea2';

  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: '#000', color: '#fff', overflowX: 'hidden' }}>
      <div className="bg-animation" />
      <div className="discipline-layer">
        {lineas.map((pos, i) => (
          <div key={i} className="discipline-line" style={{ left: `${pos}%`, animationDelay: `${i * 1.2}s` }} />
        ))}
      </div>

      {/* ── BOTÓN HISTORIAL ─────────────────────────────────────────────── */}
      <div style={{ position: 'fixed', top: '24px', right: '24px', zIndex: 1001 }}>
        <button
          onClick={() => setMenuAbierto(!menuAbierto)}
          style={{ border: '2px solid #034ea2', background: 'rgba(0,0,0,0.85)', color: '#fff', padding: '14px 28px', fontWeight: '900', fontSize: '13px', letterSpacing: '4px', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.3s ease' }}
          onMouseEnter={e => e.currentTarget.style.background = '#034ea2'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.85)'}
        >
          {menuAbierto ? '✕ CERRAR' : 'HISTORIAL'}
        </button>
      </div>

      {/* ── PANEL HISTORIAL ─────────────────────────────────────────────── */}
      <div className={`sidebar-historial ${menuAbierto ? 'open' : ''}`}>
        <h2 style={{ color: '#034ea2', fontWeight: '900', fontSize: '16px', letterSpacing: '3px', textTransform: 'uppercase', borderBottom: '1px solid #034ea2', paddingBottom: '16px', marginBottom: '20px' }}>
          {usuario ? `HISTORIAL DE ${usuario.nombre}` : 'HISTORIAL'}
        </h2>
        {historial.length > 0 && (
          <button onClick={handleLimpiar} style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: '#cc3333', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '20px' }}>
            ✕ Limpiar historial
          </button>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {historial.length === 0 ? (
            <p style={{ color: '#444', fontSize: '11px', textAlign: 'center', marginTop: '40px', letterSpacing: '3px', textTransform: 'uppercase' }}>
              Sin registros aún
            </p>
          ) : historial.map((h, i) => (
            <div key={h.id} onClick={() => { setHojaExamen(h.datos); setMenuAbierto(false); }}
              style={{ background: '#fff', color: '#000', padding: '16px', borderRight: '6px solid #034ea2', cursor: 'pointer', transition: 'all 0.2s ease' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#eee'; e.currentTarget.style.transform = 'translateX(-8px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.transform = 'translateX(0)'; }}
            >
              <p style={{ fontWeight: '900', fontSize: '12px', textTransform: 'uppercase', margin: 0 }}>EXAMEN #{historial.length - i}</p>
              <p style={{ fontSize: '10px', opacity: 0.5, marginTop: '4px', fontFamily: 'monospace' }}>{h.fecha}</p>
              <p style={{ fontSize: '9px', opacity: 0.35, marginTop: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {h.datos.map(d => d.materia).join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── CONTENIDO PRINCIPAL ─────────────────────────────────────────── */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '48px 24px 80px', width: '100%', boxSizing: 'border-box' }}>
        <p style={{ fontSize: '9px', letterSpacing: '12px', textTransform: 'uppercase', opacity: 0.3, marginBottom: '12px' }}>LAS FIJAS</p>
        <h1 style={{ fontSize: '2.2rem', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '8px', marginBottom: '48px', textAlign: 'center' }}>
          EXAMEN GENERADO
        </h1>

        <div className="contenedor-papel-extenso" style={{ width: '100%', maxWidth: '900px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
            {hojaExamen.map((p, idx) => (
              <div key={p.id + idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '12px' }}>
                  <span style={{ fontSize: '10px', fontWeight: '900', color: '#034ea2', textTransform: 'uppercase', letterSpacing: '2px' }}>{p.materia}</span>
                  <span style={{ fontSize: '10px', color: '#999', fontFamily: 'monospace' }}>{idx + 1}/8</span>
                </div>
                <img
                  src={p.ruta} alt={`Problema de ${p.materia}`}
                  style={{ maxHeight: '200px', width: 'auto', objectFit: 'contain', mixBlendMode: 'multiply' }}
                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                />
                <div style={{ display: 'none', width: '100%', height: '160px', border: '2px dashed #ddd', borderRadius: '4px', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '8px', color: '#bbb' }}>
                  <span style={{ fontSize: '28px' }}>📄</span>
                  <span style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase' }}>{p.materia}</span>
                  <span style={{ fontSize: '9px', opacity: 0.5 }}>public/CURSOS/{p.materia}/</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Frase */}
        {frase && (
          <div style={{ width: '100%', maxWidth: '900px', marginTop: '28px', padding: '24px 36px', borderLeft: `3px solid ${color}`, background: `${color}0d` }}>
            <p style={{ fontSize: '9px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', color: color, opacity: 0.8, marginBottom: '10px' }}>
              {frase.tipo}
            </p>
            <p style={{ fontSize: '15px', fontWeight: '700', color: '#fff', lineHeight: '1.7', fontStyle: 'italic', opacity: 0.88, margin: 0 }}>
              "{frase.texto}"
            </p>
          </div>
        )}

        <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <button onClick={handleNuevoExamen} className="btn-rectangular">
            GENERAR NUEVA COMBINACIÓN
          </button>
          <Link href="/"
            style={{ fontSize: '11px', letterSpacing: '5px', textTransform: 'uppercase', color: '#555', textDecoration: 'none' }}
            onMouseEnter={e => e.currentTarget.style.color = '#fff'}
            onMouseLeave={e => e.currentTarget.style.color = '#555'}
          >
            [ FINALIZAR ]
          </Link>
        </div>
      </div>
    </div>
  );
}
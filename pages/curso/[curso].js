import { useRouter } from 'next/router';
import Link from 'next/link';

// ─── BASE DE DATOS ────────────────────────────────────────────────────────────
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

export default function CursoPage() {
  const router = useRouter();
  const { curso } = router.query;

  const imagenes = baseDeDatos[curso] || [];

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInTitle {
          from { opacity: 0; transform: translateX(-30px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .img-card {
          background: #fff;
          border-radius: 4px;
          padding: 12px;
          overflow: hidden;
          animation: fadeInUp 0.5s ease both;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: zoom-in;
        }
        .img-card:hover {
          transform: translateY(-6px) scale(1.03);
          box-shadow: 0 12px 36px rgba(3,78,162,0.4);
        }
        .img-card img {
          width: 100%;
          height: 180px;
          object-fit: contain;
          mix-blend-mode: multiply;
          display: block;
          transition: transform 0.3s ease;
        }
        .img-card:hover img {
          transform: scale(1.05);
        }
        .back-btn {
          font-size: 11px;
          letter-spacing: 5px;
          text-transform: uppercase;
          color: #555;
          text-decoration: none;
          transition: color 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .back-btn:hover { color: #fff; }
      `}</style>

      <div style={{ position: 'relative', minHeight: '100vh', background: '#000', color: '#fff', overflowX: 'hidden' }}>

        <div className="bg-animation" />
        <div className="discipline-layer">
          {[5,20,35,50,65,80,95].map((pos, i) => (
            <div key={i} className="discipline-line" style={{ left: `${pos}%`, animationDelay: `${i * 1.3}s` }} />
          ))}
        </div>

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1000px', margin: '0 auto', padding: '60px 24px 80px' }}>

          {/* Volver */}
          <div style={{ marginBottom: '48px' }}>
            <Link href="/" className="back-btn">
              ← VOLVER
            </Link>
          </div>

          {/* Título del curso */}
          <div style={{ marginBottom: '48px', borderLeft: '3px solid #034ea2', paddingLeft: '20px', animation: 'slideInTitle 0.5s ease both' }}>
            <p style={{ fontSize: '10px', letterSpacing: '6px', textTransform: 'uppercase', color: '#034ea2', opacity: 0.7, marginBottom: '8px', fontWeight: '900' }}>
              VALOTARIO
            </p>
            <h1 style={{ fontSize: '3rem', fontWeight: '900', letterSpacing: '8px', textTransform: 'uppercase', margin: 0 }}>
              {curso || '...'}
            </h1>
            <p style={{ fontSize: '11px', color: '#555', fontFamily: 'monospace', marginTop: '8px' }}>
              {imagenes.length} problema{imagenes.length !== 1 ? 's' : ''} disponible{imagenes.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Sin imágenes aún */}
          {imagenes.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px 0', color: '#333' }}>
              <p style={{ fontSize: '40px', marginBottom: '16px' }}>📂</p>
              <p style={{ fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase' }}>Curso no encontrado</p>
            </div>
          )}

          {/* Grilla de imágenes */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            {imagenes.map((img, idx) => (
              <div key={img} className="img-card" style={{ animationDelay: `${idx * 0.07}s` }}>
                <p style={{ fontSize: '9px', color: '#034ea2', fontWeight: '900', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '8px', textAlign: 'center' }}>
                  #{idx + 1}
                </p>
                <img
                  src={`/CURSOS/${curso}/${img}`}
                  alt={`${curso} problema ${idx + 1}`}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Placeholder */}
                <div style={{ display: 'none', height: '180px', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '6px', color: '#ccc' }}>
                  <span style={{ fontSize: '28px' }}>📄</span>
                  <span style={{ fontSize: '8px', opacity: 0.5, letterSpacing: '2px', textTransform: 'uppercase' }}>Sin imagen</span>
                  <span style={{ fontSize: '7px', opacity: 0.3 }}>public/CURSOS/{curso}/{img}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Botón ir al examen */}
          <div style={{ marginTop: '60px', display: 'flex', justifyContent: 'center' }}>
            <Link href="/examen">
              <button className="btn-rectangular">
                DAR EXAMEN ALEATORIO
              </button>
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}
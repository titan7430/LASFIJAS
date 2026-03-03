export default function handler(req, res) {
  if (req.method === 'POST') {
    const { image } = req.body;

    // Lista de tus cursos exactos
    const cursosDisponibles = [
      "ALGEBRA", "RV", "RM", "TRIGONOMETRIA", 
      "ARITMETICA", "FISICA", "QUIMICA", "GEOMETRIA"
    ];

    // Simulamos que la IA detecta que el problema es de ALGEBRA
    // (En el futuro, aquí la IA analizará la imagen y elegirá el curso correcto)
    const cursoDetectado = "ALGEBRA"; 

    const respuestaIA = {
      curso: cursoDetectado, // Esto activará el filtro en visualization.js
      solucion: "Determinar el valor de x en la ecuación exponencial.",
      pasos: [
        "1. Observamos las bases de la ecuación.",
        "2. Aplicamos propiedades de exponentes de tu carpeta de " + cursoDetectado + ".",
        "3. Igualamos los exponentes.",
        "4. Resolvemos la ecuación lineal resultante."
      ],
      resultado: "x = 2"
    };

    res.status(200).json(respuestaIA);
  } else {
    res.status(405).json({ message: 'Método no permitido' });
  }
}
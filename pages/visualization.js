import { useEffect, useState } from 'react';

export default function Visualization() {
  const [result, setResult] = useState('');

  useEffect(() => {
    const data = localStorage.getItem('scanResult');
    setResult(data || 'No hay datos de escaneo');
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Resolución de la IA</h2>
      <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-500">
        <p className="text-lg text-gray-700 italic">"{result}"</p>
        <div className="mt-4 p-4 bg-gray-50 rounded text-sm">
          <strong>Tip de "Las Fijas":</strong> Recuerda revisar siempre los signos antes de operar.
        </div>
      </div>
    </div>
  );
}
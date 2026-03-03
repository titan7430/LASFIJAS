import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Scan() {
  const [image, setImage] = useState(null);
  const router = useRouter();

  const handleUpload = () => {
    // Simulamos que la IA analiza la imagen y guardamos el resultado
    localStorage.setItem('scanResult', 'Álgebra: Ecuaciones de Segundo Grado');
    router.push('/visualization');
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Escanear Ejercicio</h2>
      <input 
        type="file" 
        onChange={(e) => setImage(e.target.files[0])}
        className="block w-full text-sm text-gray-500 mb-4"
      />
      {image && (
        <button 
          onClick={handleUpload}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Analizar con IA
        </button>
      )}
    </div>
  );
}
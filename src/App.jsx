import React, { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

function App() {
  const [text, setText] = useState("https://rayito-delivery.vercel.app/");

  const downloadQR = () => {
    const canvas = document.getElementById("qr-gen");
    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
    let downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = `codigo-qr.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>Generador de QR Permanente</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Pega aquí tu enlace..."
          style={{ padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
      </div>

      <div style={{ background: '#f0f0f0', padding: '20px', display: 'inline-block', borderRadius: '10px' }}>
        <QRCodeCanvas 
          id="qr-gen"
          value={text} 
          size={256} 
          level={"H"} // Alta recuperación de errores
          includeMargin={true}
        />
      </div>

      <div style={{ marginTop: '20px' }}>
        <button 
          onClick={downloadQR}
          style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          Descargar QR en PNG
        </button>
      </div>
      
      <p style={{ color: '#666', marginTop: '10px' }}>
        Este QR es <b>estático</b>: funcionará para siempre sin suscripciones.
      </p>
    </div>
  );
}

export default App;
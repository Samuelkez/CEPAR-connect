import React from 'react';
import BackgroundPattern from '../components/BackgroundPattern';

const Teste: React.FC = () => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column'
    }}>
      <BackgroundPattern />
      <div style={{ 
        position: 'relative', 
        zIndex: 1, 
        color: '#086c2c', 
        textAlign: 'center',
        background: 'rgba(255, 255, 255, 0.9)',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <h1>🎨 SVG de Fundo Teste</h1>
        <p>Se você está vendo formas verdes no fundo, o SVG está funcionando!</p>
        <p>Se o fundo está branco, há algum problema com o CSS ou importação.</p>
      </div>
    </div>
  );
};

export default Teste; 
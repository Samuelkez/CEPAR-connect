import React from 'react';
import {
  IonContent,
  IonPage,
  IonButton,
  IonIcon,
} from '@ionic/react';
import { personOutline, laptopOutline, peopleOutline } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import './styles.css';

const Home: React.FC = () => {
  const history = useHistory();

  return (
    <IonPage>
      <IonContent className="home-content" scrollY={false} style={{ overflowY: 'hidden', position: 'relative' }}>
        <div className="background-svg" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0 }}>
          <svg 
            width="100%" 
            height="100%" 
            viewBox="0 0 1440 900" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
            style={{ 
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          >
            <defs>
              <linearGradient id="grad1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#b2f2e5" />
                <stop offset="100%" stopColor="#d0e6ff" />
              </linearGradient>
            </defs>
            <path d="M0,200 Q360,400 720,200 T1440,200 V900 H0 Z" fill="url(#grad1)"/>
            <path d="M0,400 Q360,600 720,400 T1440,400 V900 H0 Z" fill="red"/>
            <circle cx="1200" cy="100" r="60" fill="#ffd6e0" />
            <rect x="100" y="700" width="120" height="40" rx="20" fill="#b2f2e5" />
            <g>
              <rect x="300" y="120" width="60" height="40" rx="8" fill="#fff" stroke="#188038" strokeWidth="3"/>
              <rect x="315" y="130" width="30" height="5" rx="2" fill="#188038" />
              <rect x="315" y="140" width="30" height="5" rx="2" fill="#188038" />
            </g>
            <g>
              <rect x="900" y="600" width="60" height="12" rx="6" fill="#ffe066" stroke="#188038" strokeWidth="2"/>
              <polygon points="960,606 970,612 960,618" fill="#188038" />
            </g>
            <g>
              <rect x="600" y="800" width="100" height="12" rx="6" fill="#d0e6ff" stroke="#188038" strokeWidth="2"/>
              <rect x="610" y="804" width="6" height="4" fill="#188038" />
              <rect x="630" y="804" width="6" height="4" fill="#188038" />
              <rect x="650" y="804" width="6" height="4" fill="#188038" />
            </g>
            <g>
              <ellipse cx="1100" cy="750" rx="24" ry="32" fill="#fffbe6" stroke="#ffd600" strokeWidth="3"/>
              <rect x="1088" y="780" width="24" height="8" rx="4" fill="#ffd600" />
            </g>
          </svg>
        </div>
        <div className="container" style={{ border: '4px solid blue', marginTop: '20px' }}>
          <div className="top-logo-container" style={{ marginTop: '8px' }}>
            <img 
              src="/assets/images/logos/cepar-logo.png" 
              alt="Logo CEPAR" 
              className="top-logo" 
              style={{ margin: '0 auto', display: 'block' }}
            />
          </div>
          <div className="buttons-container" style={{ marginTop: '20px', gap: '8px' }}>
            <div className="button-wrapper">
              <div className="icon-button">
                <IonIcon icon={personOutline} className="role-icon" />
              </div>
              <IonButton
                expand="block"
                fill="clear"
                onClick={() => history.push('/professor/login')}
                className="role-button"
              >
                Professor
              </IonButton>
            </div>
            <div className="button-wrapper">
              <div className="icon-button">
                <IonIcon icon={laptopOutline} className="role-icon" />
              </div>
              <IonButton
                expand="block"
                fill="clear"
                onClick={() => history.push('/coordenador/login')}
                className="role-button"
              >
                Coordenador
              </IonButton>
            </div>
            <div className="button-wrapper">
              <div className="icon-button">
                <IonIcon icon={peopleOutline} className="role-icon" />
              </div>
              <IonButton
                expand="block"
                fill="clear"
                onClick={() => history.push('/responsaveis/login')}
                className="role-button"
              >
                Responsáveis
              </IonButton>
            </div>
          </div>
        </div>
        <div style={{ color: 'red', fontSize: 24, textAlign: 'center' }}>
          TESTE HOME VERDADEIRA
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;

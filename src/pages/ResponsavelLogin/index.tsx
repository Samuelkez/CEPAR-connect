import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonInput,
  IonButton,
  IonLabel,
  IonIcon,
  IonButtons,
  IonBackButton,
  IonText,
  IonModal,
  IonLoading
} from '@ionic/react';
import { personOutline, lockClosedOutline } from 'ionicons/icons';
import logoCepar from '../../assets/cepar-connect.png';
import './styles.css';

const ResponsavelLogin: React.FC = () => {
  const [matricula, setMatricula] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetError, setResetError] = useState('');
  const [resetSuccess, setResetSuccess] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: Implementar lógica de autenticação
    setTimeout(() => setLoading(false), 1000);
  };

  const handleResetPassword = async () => {
    setResetError('');
    setResetSuccess('');
    // TODO: Implementar lógica de reset de senha
    setTimeout(() => {
      setResetSuccess('Email de redefinição enviado!');
      setShowResetModal(false);
    }, 1000);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': '#006d2b', '--color': 'white' }}>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/login" />
          </IonButtons>
          <IonTitle>Login Responsável</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="login-container">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 16 }}>
            <img src={logoCepar} alt="Logo CEPAR" style={{ width: 90, height: 90, marginBottom: 8 }} />
          </div>
          <div className="login-box">
            <h2 className="login-title">Bem-vindo Responsável</h2>
            <p className="login-subtitle">Faça login para acessar o sistema</p>
            <form onSubmit={handleLogin}>
              <div className="login-input-group">
                <IonLabel position="stacked">Matrícula</IonLabel>
                <div className="input-icon-wrapper">
                  <IonIcon icon={personOutline} className="input-icon" />
                  <IonInput
                    type="text"
                    value={matricula}
                    onIonChange={e => setMatricula(e.detail.value!)}
                    required
                    className="login-input"
                  />
                </div>
              </div>
              <div className="login-input-group">
                <IonLabel position="stacked">Senha</IonLabel>
                <div className="input-icon-wrapper">
                  <IonIcon icon={lockClosedOutline} className="input-icon" />
                  <IonInput
                    type="password"
                    value={senha}
                    onIonChange={e => setSenha(e.detail.value!)}
                    required
                    className="login-input"
                  />
                </div>
              </div>
              <div className="forgot-password-link">
                <a href="#" onClick={e => { e.preventDefault(); setShowResetModal(true); }}>ESQUECI MINHA SENHA</a>
              </div>
              <IonButton expand="block" type="submit" className="login-btn">
                Entrar
              </IonButton>
            </form>
          </div>
        </div>

        <IonModal isOpen={showResetModal} onDidDismiss={() => setShowResetModal(false)}>
          <IonHeader>
            <IonToolbar>
              <IonTitle>Redefinir Senha</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setShowResetModal(false)}>Fechar</IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <IonInput
              type="email"
              placeholder="Email"
              value={resetEmail}
              onIonChange={e => setResetEmail(e.detail.value!)}
            />
            {resetError && <IonText color="danger">{resetError}</IonText>}
            {resetSuccess && <IonText color="success">{resetSuccess}</IonText>}
            <IonButton expand="block" onClick={handleResetPassword}>
              Enviar Email de Redefinição
            </IonButton>
          </IonContent>
        </IonModal>

        <IonLoading isOpen={loading} message="Fazendo login..." />
      </IonContent>
    </IonPage>
  );
};

export default ResponsavelLogin; 
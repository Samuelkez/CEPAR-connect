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
  IonLoading,
  IonToast,
} from '@ionic/react';
import { personOutline, lockClosedOutline } from 'ionicons/icons';
import { useHistory, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './styles.css';

const ProfessorLogin: React.FC = () => {
  const [matricula, setMatricula] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  const history = useHistory();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(email, senha);
      if (user.tipo !== 'professor') {
        setError('Acesso permitido apenas para professores');
        return;
      }
      history.push('/professor/dashboard');
    } catch (err) {
      setError('E-mail ou senha inválidos');
      console.error('Erro no login:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': '#006d2b', '--color': 'white' }}>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/login" />
          </IonButtons>
          <IonTitle>Login Professor</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="login-content">
        <div className="login-container">
          <div className="login-box" style={{ marginTop: '48px' }}>
            <h2 className="login-title">Bem-vindo Professor</h2>
            <p className="login-subtitle">Faça login para acessar o sistema</p>
            <form onSubmit={handleLogin}>
              <div className="login-input-group">
                <IonLabel position="stacked">E-mail</IonLabel>
                <div className="input-icon-wrapper">
                  <IonIcon icon={personOutline} className="input-icon" />
                  <IonInput
                    type="email"
                    value={email}
                    onIonChange={e => setEmail(e.detail.value!)}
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
              {error && (
                <IonText color="danger" className="ion-text-center">
                  <p>{error}</p>
                </IonText>
              )}
              <div className="forgot-password-link" style={{ textAlign: 'center' }}>
                <Link to="/recuperar-senha">ESQUECI MINHA SENHA</Link>
              </div>
              <IonButton expand="block" type="submit" className="login-btn">
                Entrar
              </IonButton>
            </form>
          </div>
        </div>
        <IonLoading isOpen={loading} message="Entrando..." />
        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={3000}
        />
      </IonContent>
    </IonPage>
  );
};

export default ProfessorLogin;

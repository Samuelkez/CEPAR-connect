import React, { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonButton,
  IonLabel,
  IonText,
  IonLoading,
  IonToast,
  IonButtons,
  IonBackButton
} from '@ionic/react';
import { useAuth } from '../contexts/AuthContext';

const RecuperarSenha: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const { resetPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await resetPassword(email);
      setToastMessage('E-mail de redefinição enviado com sucesso!');
      setShowToast(true);
      setEmail('');
    } catch (err) {
      setError('Erro ao enviar e-mail de redefinição.');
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
          <IonTitle>Recuperar Senha</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="login-container">
          <div className="login-box" style={{ marginTop: '48px' }}>
            <h2 className="login-title">Recuperar Senha</h2>
            <p className="login-subtitle">Digite seu e-mail para receber o link de redefinição</p>
            <form onSubmit={handleSubmit}>
              <div className="login-input-group">
                <IonLabel position="stacked">E-mail</IonLabel>
                <IonInput
                  type="email"
                  value={email}
                  onIonChange={e => setEmail(e.detail.value!)}
                  required
                  className="login-input"
                />
              </div>
              {error && (
                <IonText color="danger" className="ion-text-center">
                  <p>{error}</p>
                </IonText>
              )}
              <IonButton expand="block" type="submit" className="login-btn">
                Enviar
              </IonButton>
            </form>
          </div>
        </div>
        <IonLoading isOpen={loading} message="Enviando..." />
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

export default RecuperarSenha; 
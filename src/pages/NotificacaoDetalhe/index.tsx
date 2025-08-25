import React, { useState } from 'react';
import {
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonBadge,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonList,
  IonToast,
  IonSelect,
  IonSelectOption,
} from '@ionic/react';
import { close, alertCircle, checkmarkCircle, warningOutline, saveOutline } from 'ionicons/icons';
import { collection, addDoc, updateDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/config';
import './styles.css';

interface NotificacaoDetalheProps {
  isOpen: boolean;
  onDismiss: () => void;
  notificacao: {
    titulo: string;
    mensagem: string;
    data: string;
    status: string;
    tipo: string;
    materia?: string;
    aluno?: {
      id: string;
      nome: string;
      turma: string;
    };
    observacoes?: string;
  };
}

const formatarDataAtual = () => {
  const data = new Date();
  return data.toLocaleDateString('pt-BR', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  });
};

const getIconByType = (tipo: string) => {
  switch (tipo.toLowerCase()) {
    case 'urgente':
      return alertCircle;
    case 'normal':
      return checkmarkCircle;
    default:
      return warningOutline;
  }
};

const getBadgeColor = (tipo: string) => {
  switch (tipo.toLowerCase()) {
    case 'urgente':
      return 'danger';
    case 'normal':
      return 'success';
    default:
      return 'warning';
  }
};

const NotificacaoDetalhe: React.FC<NotificacaoDetalheProps> = ({
  isOpen,
  onDismiss,
  notificacao
}) => {
  const [alunoNome, setAlunoNome] = useState(notificacao.aluno?.nome || '');
  const [alunoTurma, setAlunoTurma] = useState(notificacao.aluno?.turma || '');
  const [materiaAtual, setMateriaAtual] = useState(notificacao.materia || '');
  const [observacoesTexto, setObservacoesTexto] = useState(notificacao.observacoes || '');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleSave = async () => {
    try {
      // Criar objeto com os dados da notificação
      const notificacaoData = {
        titulo: notificacao.titulo,
        mensagem: notificacao.mensagem,
        tipo: notificacao.tipo,
        status: 'nao_lida',
        data: formatarDataAtual(),
        aluno: {
          id: notificacao.aluno?.id || '',
          nome: alunoNome,
          turma: alunoTurma
        },
        materia: materiaAtual,
        observacoes: observacoesTexto,
        criadoEm: serverTimestamp(),
        atualizadoEm: serverTimestamp()
      };

      // Salvar no Firestore
      const notificacoesRef = collection(db, 'notificacoes');
      const docRef = await addDoc(notificacoesRef, notificacaoData);

      // Criar notificação para o responsável
      const notificacaoResponsavelData = {
        ...notificacaoData,
        destinatario: 'responsavel',
        alunoId: notificacao.aluno?.id || '',
        status: 'nao_lida'
      };

      // Salvar notificação do responsável
      const notificacoesResponsaveisRef = collection(db, 'notificacoesResponsaveis');
      await addDoc(notificacoesResponsaveisRef, notificacaoResponsavelData);

      setToastMessage('Notificação enviada com sucesso!');
      setShowToast(true);

      // Fechar o modal após um breve delay
      setTimeout(() => {
        onDismiss();
      }, 2000);

    } catch (error) {
      console.error('Erro ao salvar notificação:', error);
      setToastMessage('Erro ao enviar notificação. Tente novamente.');
      setShowToast(true);
    }
  };

  return (
    <>
      <IonModal isOpen={isOpen} onDidDismiss={onDismiss} className="notificacao-modal">
        <IonHeader>
          <IonToolbar>
            <IonTitle>Detalhes da Notificação</IonTitle>
            <IonButtons slot="end">
              <IonButton onClick={handleSave} className="save-button">
                <IonIcon icon={saveOutline} slot="start" />
                SALVAR
              </IonButton>
              <IonButton onClick={onDismiss}>
                <IonIcon icon={close} />
              </IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        
        <IonContent>
          <IonCard>
            <IonCardHeader>
              <IonBadge 
                color={getBadgeColor(notificacao.tipo)}
                className="tipo-badge"
              >
                <div className="badge-content">
                  <IonIcon icon={getIconByType(notificacao.tipo)} />
                  <span>{notificacao.tipo}</span>
                </div>
              </IonBadge>
              <IonCardTitle>{notificacao.titulo}</IonCardTitle>
              <IonCardSubtitle>{formatarDataAtual()}</IonCardSubtitle>
            </IonCardHeader>

            <IonCardContent>
              <div className="mensagem">
                {notificacao.mensagem}
              </div>

              <div className="detalhes-section">
                <h3>Detalhes do Aluno</h3>
                <IonList className="lista-detalhes">
                  <IonItem className="item-campo">
                    <IonLabel position="floating">Nome do Aluno</IonLabel>
                    <IonInput
                      value={alunoNome}
                      onIonChange={e => setAlunoNome(e.detail.value!)}
                      placeholder="Digite o nome do aluno"
                      class="input-custom"
                    />
                  </IonItem>

                  <IonItem className="item-campo">
                    <IonLabel position="floating">Turma</IonLabel>
                    <IonSelect
                      value={alunoTurma}
                      onIonChange={e => setAlunoTurma(e.detail.value)}
                      placeholder="Selecione a turma"
                      class="input-custom"
                    >
                      <IonSelectOption value="1ªA">1ªA</IonSelectOption>
                      <IonSelectOption value="1ªB">1ªB</IonSelectOption>
                      <IonSelectOption value="1ªC">1ªC</IonSelectOption>
                      <IonSelectOption value="2ªA">2ªA</IonSelectOption>
                      <IonSelectOption value="2ªB">2ªB</IonSelectOption>
                      <IonSelectOption value="2ªC">2ªC</IonSelectOption>
                      <IonSelectOption value="3ªA">3ªA</IonSelectOption>
                      <IonSelectOption value="3ªB">3ªB</IonSelectOption>
                      <IonSelectOption value="3ªC">3ªC</IonSelectOption>
                    </IonSelect>
                  </IonItem>

                  <IonItem className="item-campo">
                    <IonLabel position="floating">Matéria</IonLabel>
                    <IonInput
                      value={materiaAtual}
                      onIonChange={e => setMateriaAtual(e.detail.value!)}
                      placeholder="Digite a matéria"
                      class="input-custom"
                    />
                  </IonItem>

                  <IonItem className="item-campo">
                    <IonLabel position="floating">Observações</IonLabel>
                    <IonTextarea
                      value={observacoesTexto}
                      onIonChange={e => setObservacoesTexto(e.detail.value!)}
                      placeholder="Digite as observações"
                      rows={4}
                      class="textarea-custom"
                    />
                  </IonItem>
                </IonList>
              </div>
            </IonCardContent>
          </IonCard>
        </IonContent>
      </IonModal>

      <IonToast
        isOpen={showToast}
        onDidDismiss={() => setShowToast(false)}
        message={toastMessage}
        duration={2000}
        position="bottom"
        color={toastMessage.includes('sucesso') ? 'success' : 'danger'}
      />
    </>
  );
};

export default NotificacaoDetalhe; 
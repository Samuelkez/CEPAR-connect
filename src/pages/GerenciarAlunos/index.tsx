import React, { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonFab,
  IonFabButton,
  IonIcon,
  IonModal,
  IonButtons,
  IonButton,
  IonSearchbar,
  IonRefresher,
  IonRefresherContent,
  RefresherEventDetail
} from '@ionic/react';
import { add, close } from 'ionicons/icons';
import ListaAlunos from '../../components/ListaAlunos';
import FormularioAluno from '../../components/FormularioAluno';
import { useAlunos } from '../../hooks/useAlunos';
import { Aluno } from '../../firebase/services';

const GerenciarAlunos: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [alunoSelecionado, setAlunoSelecionado] = useState<Aluno | undefined>();
  const [searchText, setSearchText] = useState('');
  const { alunos, loading, carregarAlunos, adicionarAluno, atualizarAluno } = useAlunos();

  const handleRefresh = async (event: CustomEvent<RefresherEventDetail>) => {
    await carregarAlunos();
    event.detail.complete();
  };

  const handleSubmit = async (aluno: Omit<Aluno, 'id'>) => {
    if (alunoSelecionado) {
      await atualizarAluno(alunoSelecionado.id!, aluno);
    } else {
      await adicionarAluno(aluno);
    }
    setShowModal(false);
    setAlunoSelecionado(undefined);
  };

  const handleAlunoClick = (aluno: Aluno) => {
    setAlunoSelecionado(aluno);
    setShowModal(true);
  };

  const alunosFiltrados = alunos.filter(aluno =>
    aluno.nome.toLowerCase().includes(searchText.toLowerCase()) ||
    aluno.ra.toLowerCase().includes(searchText.toLowerCase()) ||
    aluno.turma.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Gerenciar Alunos</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSearchbar
            value={searchText}
            onIonChange={e => setSearchText(e.detail.value!)}
            placeholder="Buscar alunos..."
          />
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent />
        </IonRefresher>

        <ListaAlunos
          onAlunoClick={handleAlunoClick}
        />

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => setShowModal(true)}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>

        <IonModal isOpen={showModal} onDidDismiss={() => {
          setShowModal(false);
          setAlunoSelecionado(undefined);
        }}>
          <IonHeader>
            <IonToolbar>
              <IonTitle>
                {alunoSelecionado ? 'Editar Aluno' : 'Novo Aluno'}
              </IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setShowModal(false)}>
                  <IonIcon icon={close} />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <FormularioAluno
              aluno={alunoSelecionado}
              onSubmit={handleSubmit}
              onCancel={() => setShowModal(false)}
            />
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default GerenciarAlunos; 
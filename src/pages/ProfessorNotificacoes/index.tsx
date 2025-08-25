import React, { useState, useEffect, useCallback } from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon,
  IonFab,
  IonFabButton,
  IonModal,
  IonInput,
  IonTextarea,
  IonToast,
  IonSelect,
  IonSelectOption,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  useIonAlert,
} from '@ionic/react';
import { add, trash } from 'ionicons/icons';
import { notificacoesService, alunosService } from '../../firebase/services';
import { useAuth } from '../../contexts/AuthContext';
import './styles.css';
import BackgroundPattern from '../../components/BackgroundPattern';

const ProfessorNotificacoes: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [notificacoes, setNotificacoes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);
  const { user } = useAuth();
  
  // Campos para notificação específica do aluno
  const [nomeAluno, setNomeAluno] = useState('');
  const [turma, setTurma] = useState('');
  const [materia, setMateria] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [alunosDaTurma, setAlunosDaTurma] = useState<any[]>([]);
  const [presentAlert] = useIonAlert();

  useEffect(() => {
    const fetchNotificacoes = async () => {
      if (user?.id) {
        try {
          const lista = await notificacoesService.buscarPorCriador(user.id);
          setNotificacoes(lista);
        } catch (e) {
          console.error('Erro ao carregar notificações:', e);
          setNotificacoes([]);
        }
      }
      setLoading(false);
    };
    fetchNotificacoes();
  }, [user]);

  // Buscar alunos da turma ao selecionar turma
  useEffect(() => {
    if (turma) {
      (async () => {
        try {
          const todosAlunos = await alunosService.listar();
          const filtrados = todosAlunos.filter((a: any) => a.turma === turma);
          setAlunosDaTurma(filtrados);
        } catch (e) {
          setAlunosDaTurma([]);
        }
      })();
    } else {
      setAlunosDaTurma([]);
      setNomeAluno('');
    }
  }, [turma]);

  const limparFormulario = useCallback(() => {
    setMensagem('');
    setNomeAluno('');
    setTurma('');
    setMateria('');
    setShowModal(false);
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!nomeAluno || !turma || !mensagem) {
      alert('Por favor, preencha todos os campos obrigatórios!');
      return;
    }

    setModalLoading(true);
    try {
      // Buscar aluno pelo nome e turma
      const alunoData = await alunosService.buscarPorNomeETurma(nomeAluno, turma);
      
      if (!alunoData) {
        alert('Aluno não encontrado!');
        setModalLoading(false);
        return;
      }
      
      // Salvar a notificação com o campo 'destinatarios' usando o RA do aluno
      const novaNotificacao = {
        titulo: materia || 'Notificação do Professor',
        mensagem,
        tipo: 'geral' as 'geral' | 'urgente' | 'aviso',
        data: new Date().toISOString(),
        status: 'ativo' as 'ativo',
        prioridade: 'normal' as 'normal',
        criadoPor: user?.id || 'professor',
        destinatarios: [alunoData.ra],
        lida: false,
        alunoNome: alunoData.nome,
        turma: alunoData.turma,
        ra: alunoData.ra
      };
      
      console.log('--- DADOS DA NOVA NOTIFICAÇÃO (PROFESSOR) ---');
      console.log(novaNotificacao);

      await notificacoesService.adicionar(novaNotificacao);
      
      // Atualizar lista, buscando apenas as do criador
      if(user?.id) {
        const lista = await notificacoesService.buscarPorCriador(user.id);
        setNotificacoes(lista);
      }

      limparFormulario();
      setShowToast(true);
    } catch (e: any) {
      console.error('Erro ao salvar notificação:', e);
      alert('Erro ao salvar notificação! ' + (e && e.message ? e.message : JSON.stringify(e)));
    }
    setModalLoading(false);
  }, [nomeAluno, turma, mensagem, materia, user, limparFormulario]);

  const excluirNotificacao = useCallback(async (id: string) => {
    presentAlert({
      header: 'Confirmação',
      message: 'Você tem certeza que deseja apagar esta notificação?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Apagar',
          role: 'destructive',
          handler: async () => {
            try {
              await notificacoesService.excluir(id);
              if (user?.id) {
                const lista = await notificacoesService.buscarPorCriador(user.id);
                setNotificacoes(lista);
              }
            } catch (e) {
              alert('Erro ao excluir notificação!');
            }
          },
        },
      ],
    });
  }, [user, presentAlert]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': '#086c2c', '--color': 'white' }}>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/professor/dashboard" style={{ color: 'white' }} />
          </IonButtons>
          <IonTitle style={{ color: 'white' }}>Notificações</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <div className="notificacoes-container">
          {loading ? (
            <div style={{ textAlign: 'center', marginTop: 32 }}>Carregando notificações...</div>
          ) : notificacoes.length === 0 ? (
            <div style={{ textAlign: 'center', marginTop: 32, color: '#888' }}>Nenhuma notificação cadastrada.</div>
          ) : (
            <IonList>
              {notificacoes.map(notificacao => (
                <div className="notificacao-item" key={notificacao.id}>
                  <div className="notificacao-conteudo">
                    <div className="notificacao-titulo">{notificacao.titulo}</div>
                    <div className="notificacao-mensagem">{notificacao.mensagem}</div>
                    <div className="notificacao-data">{new Date(notificacao.data).toLocaleDateString('pt-BR')}</div>
                  </div>
                  <button
                    className="btn-apagar-notificacao"
                    onClick={() => excluirNotificacao(notificacao.id)}
                    title="Apagar notificação"
                  >
                    <IonIcon icon={trash} className="icon-lixeira" />
                  </button>
                </div>
              ))}
            </IonList>
          )}
        </div>

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => setShowModal(true)} style={{ '--background': '#086c2c' }}>
            <IonIcon icon={add} style={{ color: '#fff', fontSize: '28px' }} />
          </IonFabButton>
        </IonFab>

        <IonModal isOpen={showModal} onDidDismiss={limparFormulario}>
          <div className="ion-padding">
            <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Criar Nova Notificação</h2>

            <div style={{ padding: '0 20px' }}>
              <IonItem>
                <IonSelect
                  label="Turma"
                  labelPlacement="stacked"
                  value={turma}
                  onIonChange={e => setTurma(e.detail.value)}
                  placeholder="Selecione a turma"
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

              <IonItem>
                <IonSelect
                  label="Nome do Aluno"
                  labelPlacement="stacked"
                  value={nomeAluno}
                  onIonChange={e => setNomeAluno(e.detail.value)}
                  placeholder={turma ? "Selecione o aluno" : "Selecione a turma primeiro"}
                  disabled={!turma || alunosDaTurma.length === 0}
                >
                  {alunosDaTurma.map(aluno => (
                    <IonSelectOption key={aluno.id} value={aluno.nome}>{aluno.nome}</IonSelectOption>
                  ))}
                </IonSelect>
              </IonItem>

              <IonItem>
                <IonInput
                  label="Matéria"
                  labelPlacement="stacked"
                  value={materia}
                  onIonChange={e => setMateria(e.detail.value!)}
                  placeholder="Matéria"
                />
              </IonItem>

              <IonItem>
                <IonTextarea
                  label="Mensagem"
                  labelPlacement="stacked"
                  value={mensagem}
                  onIonChange={e => setMensagem(e.detail.value!)}
                  placeholder="Digite sua mensagem"
                  rows={6}
                />
              </IonItem>

              <IonButton
                expand="block"
                onClick={handleSubmit}
                style={{ 
                  marginTop: '20px',
                  '--background': '#086c2c',
                  '--color': 'white',
                  textTransform: 'uppercase',
                  fontWeight: 'bold'
                }}
              >
                ENVIAR NOTIFICAÇÃO
              </IonButton>

              <IonButton
                expand="block"
                fill="outline"
                onClick={limparFormulario}
                style={{ 
                  marginTop: '10px',
                  '--border-color': '#666',
                  '--color': '#fff',
                  color: '#fff',
                  textTransform: 'uppercase',
                  fontWeight: 'bold'
                }}
              >
                CANCELAR
              </IonButton>
            </div>
          </div>
        </IonModal>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message="Notificação enviada com sucesso!"
          duration={2000}
          color="success"
        />
      </IonContent>
    </IonPage>
  );
};

export default ProfessorNotificacoes; 

import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  IonBadge,
  IonRefresher,
  IonRefresherContent,
  IonSegment,
  IonSegmentButton,
  IonButton,
  IonModal,
  IonTextarea,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonFab,
  IonFabButton,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonToast,
} from '@ionic/react';
import {
  notificationsOutline,
  timeOutline,
  warningOutline,
  checkmarkCircleOutline,
  bookOutline,
  alertCircleOutline,
  peopleOutline,
  documentTextOutline,
  chatbubbleOutline,
  calendarOutline,
  checkmarkOutline,
  add,
} from 'ionicons/icons';
import NotificacaoDetalhe from '../NotificacaoDetalhe';
import './styles.css';
import BackgroundPattern from '../../components/BackgroundPattern';
import { alunosService, notificacoesService } from '../../firebase/services';

interface Notificacao {
  id: string;
  titulo: string;
  mensagem: string;
  data: string;
  status: 'lida' | 'nao_lida';
  tipo: 'presenca' | 'academico' | 'comportamento';
  materia?: string;
  aluno: {
    id: string;
    nome: string;
  };
  detalhes?: {
    materia?: string;
    professor?: string;
    avaliacao?: string;
    nota?: string;
    mediaClasse?: string;
    conteudo?: string;
    recuperacao?: string;
    data?: string;
    aulas?: string[];
    professores?: string[];
    horarios?: string;
  };
}

const Notificacoes: React.FC = () => {
  const history = useHistory();
  const [selectedSegment, setSelectedSegment] = useState<string>('todas');
  const [selectedNotificacao, setSelectedNotificacao] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [justificativa, setJustificativa] = useState('');
  const [showCriarModal, setShowCriarModal] = useState(false);
  const [novoNomeAluno, setNovoNomeAluno] = useState('');
  const [novaTurma, setNovaTurma] = useState('');
  const [novaMateria, setNovaMateria] = useState('');
  const [novaMensagem, setNovaMensagem] = useState('');
  const [showToast, setShowToast] = useState(false);

  // Dados de exemplo para notificações
  const notificacoes: Notificacao[] = [
    {
      id: '1',
      titulo: 'Falta na Aula',
      mensagem: 'Seu filho(a) não compareceu à aula de Matemática',
      data: '2024-03-25',
      status: 'nao_lida',
      tipo: 'presenca',
      materia: 'Matemática',
      aluno: {
        id: '1',
        nome: 'João Silva'
      }
    },
    {
      id: '2',
      titulo: 'Nota Trimestral',
      mensagem: 'Nova nota disponível para a prova de Física',
      data: '2024-03-24',
      status: 'lida',
      tipo: 'academico',
      materia: 'Física',
      aluno: {
        id: '1',
        nome: 'João Silva'
      }
    },
    {
      id: '3',
      titulo: 'Ocorrência',
      mensagem: 'Registro de comportamento em sala de aula',
      data: '2024-03-23',
      status: 'nao_lida',
      tipo: 'comportamento',
      materia: 'História',
      aluno: {
        id: '1',
        nome: 'João Silva'
      }
    }
  ];

  const handleRefresh = (event: CustomEvent) => {
    setTimeout(() => {
      event.detail.complete();
    }, 1500);
  };

  const handleNotificacaoClick = (notificacaoId: string) => {
    setSelectedNotificacao(notificacaoId);
    setShowModal(true);
  };

  const handleJustificarFalta = () => {
    console.log('Justificativa enviada:', justificativa);
    setJustificativa('');
    setShowModal(false);
  };

  const getIconByTipo = (tipo: string) => {
    switch (tipo) {
      case 'presenca':
        return timeOutline;
      case 'academico':
        return bookOutline;
      case 'comportamento':
        return alertCircleOutline;
      default:
        return notificationsOutline;
    }
  };

  const getBadgeColor = (tipo: string) => {
    switch (tipo) {
      case 'presenca':
        return 'danger';
      case 'academico':
        return 'success';
      case 'comportamento':
        return 'warning';
      default:
        return 'medium';
    }
  };

  const filtrarNotificacoes = () => {
    if (selectedSegment === 'todas') return notificacoes;
    if (selectedSegment === 'nao_lidas') return notificacoes.filter(n => n.status === 'nao_lida');
    return notificacoes.filter(n => n.tipo === selectedSegment);
  };

  const renderDetalhesNotificacao = () => {
    if (!selectedNotificacao) return null;

    const notificacao = notificacoes.find(n => n.id === selectedNotificacao);

    if (!notificacao) return null;

    switch (notificacao.tipo) {
      case 'academico':
        return (
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>{notificacao.titulo}</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <p>
                <strong>Matéria:</strong> {notificacao.detalhes?.materia}
              </p>
              <p>
                <strong>Professor:</strong> {notificacao.detalhes?.professor}
              </p>
              <p>
                <strong>Avaliação:</strong> {notificacao.detalhes?.avaliacao}
              </p>
              <p>
                <strong>Nota:</strong> {notificacao.detalhes?.nota}
              </p>
              <p>
                <strong>Média da Classe:</strong> {notificacao.detalhes?.mediaClasse}
              </p>
              <p>
                <strong>Conteúdo:</strong> {notificacao.detalhes?.conteudo}
              </p>
              <p>
                <strong>Recuperação:</strong> {notificacao.detalhes?.recuperacao}
              </p>
              <IonButton expand="block" color="success">
                <IonIcon icon={chatbubbleOutline} slot="start" />
                Solicitar Reunião com Professor
              </IonButton>
            </IonCardContent>
          </IonCard>
        );

      case 'presenca':
        return (
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>Detalhes da Falta</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <p>
                <strong>Data:</strong> {notificacao.detalhes?.data}
              </p>
              <p>
                <strong>Aulas Perdidas:</strong>
              </p>
              <ul>
                {notificacao.detalhes?.aulas.map((aula: string, index: number) => (
                  <li key={index}>
                    {aula} - Prof. {notificacao.detalhes?.professores[index]}
                  </li>
                ))}
              </ul>
              <p>
                <strong>Horário:</strong> {notificacao.detalhes?.horarios}
              </p>

              <IonTextarea
                placeholder="Digite aqui a justificativa da falta..."
                value={justificativa}
                onIonChange={e => setJustificativa(e.detail.value!)}
                className="justificativa-textarea"
              />

              <IonButton expand="block" color="success" onClick={handleJustificarFalta}>
                <IonIcon icon={checkmarkOutline} slot="start" />
                Enviar Justificativa
              </IonButton>
            </IonCardContent>
          </IonCard>
        );

      case 'comportamento':
        return (
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>Ocorrência Comportamental</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <p>
                <strong>Data:</strong> {notificacao.data}
              </p>
              <p>
                <strong>Descrição:</strong> {notificacao.mensagem}
              </p>
              <IonButton expand="block" color="success" onClick={() => history.push('/coordenador/notificacoes')}>
                <IonIcon icon={chatbubbleOutline} slot="start" />
                Conversar com Coordenador
              </IonButton>
            </IonCardContent>
          </IonCard>
        );

      default:
        return null;
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': '#086c2c', '--color': 'white' }}>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/responsaveis-dashboard" />
          </IonButtons>
          <IonTitle>Notificações</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent />
        </IonRefresher>

        <IonSegment
          value={selectedSegment}
          onIonChange={e => setSelectedSegment(String(e.detail.value))}
        >
          <IonSegmentButton value="todas">
            <IonLabel>Todas</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="nao_lidas">
            <IonLabel>Não Lidas</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="presenca">
            <IonLabel>Presença</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="academico">
            <IonLabel>Acadêmico</IonLabel>
          </IonSegmentButton>
        </IonSegment>

        <IonList>
          {filtrarNotificacoes().map(notificacao => (
            <IonItem
              key={notificacao.id}
              className={`${
                notificacao.status === 'lida' ? 'notificacao-lida' : 'notificacao-nao-lida'
              }`}
              button
              onClick={() => handleNotificacaoClick(notificacao.id)}
            >
              <IonIcon
                icon={getIconByTipo(notificacao.tipo)}
                slot="start"
                color={getBadgeColor(notificacao.tipo)}
              />
              <IonLabel>
                <h2>{notificacao.titulo}</h2>
                <p>{notificacao.mensagem}</p>
                <p className="data-notificacao">
                  {new Date(notificacao.data).toLocaleDateString('pt-BR')}
                </p>
              </IonLabel>
              {notificacao.status === 'nao_lida' && (
                <IonBadge color={getBadgeColor(notificacao.tipo)}>Nova</IonBadge>
              )}
            </IonItem>
          ))}
        </IonList>

        {selectedNotificacao && (
          <NotificacaoDetalhe
            isOpen={showModal}
            onDismiss={() => {
              setShowModal(false);
              setSelectedNotificacao(null);
            }}
            notificacao={{
              titulo: notificacoes.find(n => n.id === selectedNotificacao)?.titulo || '',
              mensagem: notificacoes.find(n => n.id === selectedNotificacao)?.mensagem || '',
              data: notificacoes.find(n => n.id === selectedNotificacao)?.data || '',
              status: notificacoes.find(n => n.id === selectedNotificacao)?.status || 'nao_lida',
              tipo: notificacoes.find(n => n.id === selectedNotificacao)?.tipo || 'presenca',
              materia: notificacoes.find(n => n.id === selectedNotificacao)?.materia,
              aluno: {
                id: notificacoes.find(n => n.id === selectedNotificacao)?.aluno.id || '',
                nome: notificacoes.find(n => n.id === selectedNotificacao)?.aluno.nome || '',
                turma: 'Turma A'
              }
            }}
          />
        )}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton color="primary" onClick={() => setShowCriarModal(true)}>
            <IonIcon icon={add} style={{ color: '#fff', fontSize: 32 }} />
          </IonFabButton>
        </IonFab>
        <IonModal isOpen={showCriarModal} onDidDismiss={() => setShowCriarModal(false)}>
          <div style={{ padding: 24 }}>
            <h2>Criar Nova Notificação</h2>
            <IonItem>
              <IonLabel position="stacked">Nome do Aluno</IonLabel>
              <IonInput value={novoNomeAluno} onIonChange={e => setNovoNomeAluno(e.detail.value!)} />
            </IonItem>
            <IonItem>
              <IonLabel position="stacked">Turma</IonLabel>
              <IonSelect value={novaTurma} placeholder="Selecione a turma" onIonChange={e => setNovaTurma(e.detail.value)}>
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
              <IonLabel position="stacked">Matéria</IonLabel>
              <IonInput value={novaMateria} onIonChange={e => setNovaMateria(e.detail.value!)} />
            </IonItem>
            <IonItem>
              <IonLabel position="stacked">Mensagem</IonLabel>
              <IonTextarea value={novaMensagem} onIonChange={e => setNovaMensagem(e.detail.value!)} />
            </IonItem>
            <IonButton expand="block" color="primary" style={{ marginTop: 24 }} onClick={async () => {
              // 1. Buscar aluno pelo nome e turma
              const alunoData = await alunosService.buscarPorNomeETurma(novoNomeAluno, novaTurma);
              if (!alunoData) {
                alert('Aluno não encontrado!');
                return;
              }
              const aluno = alunoData as import('../../firebase/services').Aluno;
              // 2. Pegar o RA do aluno
              const ra = aluno.ra;

              // 3. Salvar a notificação
              await notificacoesService.adicionar({
                titulo: novaMateria || 'Notificação',
                mensagem: novaMensagem,
                tipo: 'geral', // ajuste conforme necessário
                prioridade: 'normal', // ajuste conforme necessário
                destinatarios: [ra],
                data: new Date(),
                status: 'ativo',
                criadoPor: 'professor', // ajuste conforme necessário
                lida: false
              });

              setShowCriarModal(false);
              setNovoNomeAluno('');
              setNovaTurma('');
              setNovaMateria('');
              setNovaMensagem('');
              setShowToast(true);
            }}>
              Enviar Notificação
            </IonButton>
            <IonButton expand="block" fill="clear" color="medium" onClick={() => setShowCriarModal(false)}>
              Cancelar
            </IonButton>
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

export default Notificacoes;

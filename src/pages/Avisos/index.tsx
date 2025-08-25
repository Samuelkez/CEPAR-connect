import React, { useState } from 'react';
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
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonModal,
  IonTextarea,
  IonItemDivider,
  IonChip,
  IonFab,
  IonFabButton,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonDatetime,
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
  schoolOutline,
  add,
  alertCircle,
  informationCircle,
  checkmark,
  close,
  trash,
} from 'ionicons/icons';
import './styles.css';
import BackgroundPattern from '../../components/BackgroundPattern';
import { avisosService } from '../../firebase/services';
import { useAuth } from '../../contexts/AuthContext';

const Avisos: React.FC = () => {
  const [selectedAviso, setSelectedAviso] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [comentario, setComentario] = useState('');
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [avisos, setAvisos] = useState<any[]>([]);
  const { user } = useAuth();
  const [showAddModal, setShowAddModal] = useState(false);
  const [novoTitulo, setNovoTitulo] = useState('');
  const [novaMensagem, setNovaMensagem] = useState('');
  const [novoTipo, setNovoTipo] = useState<'geral' | 'importante' | 'urgente'>('geral');
  const [novaData, setNovaData] = useState('');
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    const fetchAvisos = async () => {
      const lista = await avisosService.listar();
      setAvisos(lista);
    };
    fetchAvisos();
  }, []);

  const handleRefresh = (event: CustomEvent) => {
    setTimeout(() => {
      event.detail.complete();
    }, 1500);
  };

  const handleAvisoClick = (aviso: any) => {
    setSelectedAviso(aviso);
    setShowModal(true);
  };

  const handleEnviarComentario = () => {
    console.log('Comentário enviado:', comentario);
    setComentario('');
    setShowModal(false);
  };

  const getIconByTipo = (tipo: string) => {
    switch (tipo) {
      case 'academico':
        return bookOutline;
      case 'evento':
        return calendarOutline;
      default:
        return notificationsOutline;
    }
  };

  const getPrioridadeClass = (prioridade: string) => {
    switch (prioridade) {
      case 'alta':
        return 'prioridade-alta';
      case 'media':
        return 'prioridade-media';
      default:
        return 'prioridade-normal';
    }
  };

  const handleSubmit = () => {
    // Implementar lógica de envio
    setShowModal(false);
  };

  const handleAddAviso = async () => {
    setLoading(true);
    try {
      await avisosService.adicionar({
        titulo: novoTitulo,
        mensagem: novaMensagem,
        tipo: novoTipo,
        data: novaData || new Date().toISOString(),
        status: 'ativo',
        criadoPor: user.id,
        destinatarios: [],
      });
      setShowAddModal(false);
      setNovoTitulo('');
      setNovaMensagem('');
      setNovoTipo('geral');
      setNovaData('');
      // Atualiza lista
      const lista = await avisosService.listar();
      setAvisos(lista);
    } catch (e) {
      alert('Erro ao adicionar aviso!');
    }
    setLoading(false);
  };

  const handleExcluirAviso = async (id: string) => {
    await avisosService.excluir(id);
    const lista = await avisosService.listar();
    setAvisos(lista);
  };

  const renderDetalhesAviso = () => {
    if (!selectedAviso) return null;

    return (
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>{selectedAviso.titulo}</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <p>
            <strong>Data:</strong> {selectedAviso.detalhes.data}
          </p>
          <p>
            <strong>Horário:</strong> {selectedAviso.detalhes.horario}
          </p>
          <p>
            <strong>Local:</strong> {selectedAviso.detalhes.local}
          </p>
          <p>
            <strong>Duração:</strong> {selectedAviso.detalhes.duracao}
          </p>
          <p>
            <strong>Participantes:</strong> {selectedAviso.detalhes.participantes}
          </p>

          <h3>Pauta:</h3>
          <ul>
            {selectedAviso.detalhes.pauta.map((item: string, index: number) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <IonItemDivider>
            <IonLabel>Comentários</IonLabel>
          </IonItemDivider>

          <IonTextarea
            placeholder="Digite seu comentário..."
            value={comentario}
            onIonChange={e => setComentario(e.detail.value!)}
            className="comentario-textarea"
          />

          <IonButton expand="block" color="success" onClick={handleEnviarComentario}>
            <IonIcon icon={chatbubbleOutline} slot="start" />
            Enviar Comentário
          </IonButton>

          <IonButton expand="block" color="primary" className="ion-margin-top">
            <IonIcon icon={calendarOutline} slot="start" />
            Adicionar ao Calendário
          </IonButton>
        </IonCardContent>
      </IonCard>
    );
  };

  const podeAdicionar = user && (user.tipo === 'coordenador' || user.tipo === 'professor');

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/notificacoes" />
          </IonButtons>
          <IonTitle>Avisos</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent />
        </IonRefresher>

        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          {avisos.length === 0 ? (
            <div style={{ textAlign: 'center', marginTop: 32, color: '#888' }}>
              Sem avisos no momento
            </div>
          ) : (
            avisos.map((aviso, index) => (
              <IonCard key={aviso.id || index} style={{ marginTop: 16 }}>
                <IonCardHeader style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', background: '#f7f8fa' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <IonIcon icon={calendarOutline} style={{ fontSize: 24 }} />
                    <IonCardTitle style={{ fontSize: 18, color: '#222' }}>{aviso.titulo}</IonCardTitle>
                  </div>
                  {podeAdicionar && (
                    <IonButton fill="clear" color="danger" size="small" onClick={() => handleExcluirAviso(aviso.id)} style={{ marginLeft: 8 }}>
                      <IonIcon icon={trash} style={{ fontSize: 24 }} />
                    </IonButton>
                  )}
                </IonCardHeader>
                <IonCardContent>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <IonIcon icon={calendarOutline} />
                    <IonChip color="light">{aviso.data ? new Date(aviso.data).toLocaleDateString('pt-BR') : ''}</IonChip>
                    <IonChip color="primary">{aviso.tipo}</IonChip>
                    <IonBadge color="success">Ativo</IonBadge>
                  </div>
                  <div style={{ marginBottom: 8 }}>{aviso.mensagem}</div>
                </IonCardContent>
              </IonCard>
            ))
          )}
        </div>

        {podeAdicionar && (
          <IonFab vertical="bottom" horizontal="end" slot="fixed">
            <IonFabButton onClick={() => setShowAddModal(true)} style={{ '--background': '#086c2c' }}>
              <IonIcon icon={add} style={{ color: '#fff', fontSize: '28px' }} />
            </IonFabButton>
          </IonFab>
        )}

        <IonModal isOpen={showModal} onDidDismiss={() => setShowModal(false)}>
          <IonHeader>
            <IonToolbar>
              <IonTitle>Novo Aviso</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setShowModal(false)}>
                  <IonIcon icon={close} />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent>
            <div className="ion-padding">
              <IonItem>
                <IonLabel position="stacked">Título</IonLabel>
                <IonInput
                  value={titulo}
                  onIonChange={e => setTitulo(e.detail.value!)}
                  required
                />
              </IonItem>

              <IonItem>
                <IonLabel position="stacked">Descrição</IonLabel>
                <IonTextarea
                  value={descricao}
                  onIonChange={e => setDescricao(e.detail.value!)}
                  required
                />
              </IonItem>

              <IonButton expand="block" onClick={handleSubmit}>
                <IonIcon icon={checkmark} slot="start" />
                Salvar
              </IonButton>
            </div>
          </IonContent>
        </IonModal>

        <IonModal isOpen={showAddModal} onDidDismiss={() => setShowAddModal(false)}>
          <div style={{ 
            padding: '6px',
            height: 'auto',
            maxHeight: '98vh',
            background: '#fff',
            borderRadius: '8px 8px 0 0',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <h2 style={{ 
              textAlign: 'center', 
              fontSize: '13.8px',
              margin: '0 0 6px 0',
              color: '#333',
              fontWeight: '500'
            }}>
              Novo Aviso
            </h2>

            <div style={{ 
              display: 'flex',
              flexDirection: 'column',
              gap: '4px'
            }}>
              <div className="form-group" style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0px'
              }}>
                <label style={{
                  fontSize: '11px',
                  color: '#666',
                  marginBottom: '0px'
                }}>
                  Título
                </label>
                <IonInput
                  fill="solid"
                  value={novoTitulo}
                  onIonChange={e => setNovoTitulo(e.detail.value!)}
                  placeholder="Digite o título do aviso"
                  style={{
                    '--padding-top': '2px',
                    '--padding-bottom': '2px',
                    '--padding-start': '4px',
                    '--padding-end': '4px',
                    fontSize: '11px',
                    '--min-height': '26px'
                  }}
                />
              </div>

              <div className="form-group" style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0px'
              }}>
                <label style={{
                  fontSize: '11px',
                  color: '#666',
                  marginBottom: '0px'
                }}>
                  Mensagem
                </label>
                <IonTextarea
                  fill="solid"
                  value={novaMensagem}
                  onIonChange={e => setNovaMensagem(e.detail.value!)}
                  placeholder="Digite a mensagem"
                  rows={1}
                  style={{
                    '--padding-top': '2px',
                    '--padding-bottom': '2px',
                    '--padding-start': '4px',
                    '--padding-end': '4px',
                    fontSize: '11px',
                    '--min-height': '26px'
                  }}
                />
              </div>

              <div className="form-group" style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0px'
              }}>
                <label style={{
                  fontSize: '11px',
                  color: '#666',
                  marginBottom: '0px'
                }}>
                  Tipo de Aviso
                </label>
                <IonSelect
                  fill="solid"
                  value={novoTipo}
                  onIonChange={e => setNovoTipo(e.detail.value)}
                  placeholder="Selecione o tipo"
                  style={{
                    '--padding-top': '2px',
                    '--padding-bottom': '2px',
                    '--padding-start': '4px',
                    '--padding-end': '4px',
                    fontSize: '11px',
                    '--min-height': '26px'
                  }}
                  interface="popover"
                >
                  <IonSelectOption value="geral">Geral</IonSelectOption>
                  <IonSelectOption value="importante">Importante</IonSelectOption>
                  <IonSelectOption value="urgente">Urgente</IonSelectOption>
                </IonSelect>
              </div>

              <div className="form-group" style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0px'
              }}>
                <label style={{
                  fontSize: '11px',
                  color: '#666',
                  marginBottom: '0px'
                }}>
                  Data
                </label>
                <IonDatetime
                  style={{
                    '--padding-top': '2px',
                    '--padding-bottom': '2px',
                    '--padding-start': '4px',
                    '--padding-end': '4px',
                    fontSize: '11px',
                    '--min-height': '26px',
                    border: '1px solid #ddd',
                    borderRadius: '4px'
                  }}
                  value={novaData}
                  onIonChange={e => {
                    const value = e.detail.value;
                    setNovaData(Array.isArray(value) ? value[0] : value || '');
                  }}
                  presentation="date"
                  preferWheel={true}
                  min="2020-01-01"
                  max="2030-12-31"
                />
              </div>

              <div style={{
                display: 'flex',
                gap: '4px',
                marginTop: '6px',
                paddingBottom: '2px'
              }}>
                <IonButton
                  expand="block"
                  onClick={handleAddAviso}
                  style={{ 
                    flex: 1,
                    margin: 0,
                    '--padding-top': '2px',
                    '--padding-bottom': '2px',
                    height: '24px',
                    fontSize: '11px'
                  }}
                  disabled={loading}
                >
                  Salvar
                </IonButton>
                <IonButton
                  expand="block"
                  fill="outline"
                  onClick={() => {
                    setNovoTitulo('');
                    setNovaMensagem('');
                    setNovoTipo('geral');
                    setNovaData('');
                    setShowAddModal(false);
                  }}
                  style={{ 
                    flex: 1,
                    margin: 0,
                    '--padding-top': '2px',
                    '--padding-bottom': '2px',
                    height: '24px',
                    fontSize: '11px'
                  }}
                  disabled={loading}
                >
                  Cancelar
                </IonButton>
              </div>
            </div>
          </div>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default Avisos;

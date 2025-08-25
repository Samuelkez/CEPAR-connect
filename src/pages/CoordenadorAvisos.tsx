import React, { useState, useEffect } from 'react';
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
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonChip,
  IonFab,
  IonFabButton,
  IonModal,
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonDatetime,
} from '@ionic/react';
import {
  notificationsOutline,
  bookOutline,
  calendarOutline,
  add,
  create,
  trash,
} from 'ionicons/icons';
import { avisosService } from '../firebase/services';

const CoordenadorAvisos: React.FC = () => {
  const [selectedAviso, setSelectedAviso] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [avisos, setAvisos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [novoTitulo, setNovoTitulo] = useState('');
  const [novaMensagem, setNovaMensagem] = useState('');
  const [novoTipo, setNovoTipo] = useState<'geral' | 'importante' | 'urgente'>('geral');
  const [novaData, setNovaData] = useState('');
  const [modalLoading, setModalLoading] = useState(false);

  useEffect(() => {
    const fetchAvisos = async () => {
      try {
        const lista = await avisosService.listar();
        setAvisos(lista);
      } catch (e) {
        setAvisos([]);
      }
      setLoading(false);
    };
    fetchAvisos();
  }, []);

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

  const handleExcluirAviso = async (id: string) => {
    await avisosService.excluir(id);
    const lista = await avisosService.listar();
    setAvisos(lista);
  };

  const handleAddAviso = async () => {
    setModalLoading(true);
    try {
      await avisosService.adicionar({
        titulo: novoTitulo,
        mensagem: novaMensagem,
        tipo: novoTipo,
        data: novaData || new Date().toISOString(),
        status: 'ativo',
        criadoPor: 'coordenador',
        destinatarios: [],
      });
      setShowModal(false);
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
    setModalLoading(false);
  };

  const limparFormulario = () => {
    setNovoTitulo('');
    setNovaMensagem('');
    setNovoTipo('geral');
    setNovaData('');
    setShowModal(false);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/coordenador/dashboard" />
          </IonButtons>
          <IonTitle>Gerenciar Avisos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          {loading ? (
            <div style={{ textAlign: 'center', marginTop: 32 }}>Carregando avisos...</div>
          ) : avisos.length === 0 ? (
            <div style={{ textAlign: 'center', marginTop: 32, color: '#888' }}>Nenhum aviso cadastrado.</div>
          ) : (
            avisos.map((aviso, index) => (
              <IonCard key={aviso.id || index} style={{ marginTop: 16 }}>
                <IonCardHeader style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', background: '#f7f8fa' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <IonIcon icon={calendarOutline} style={{ fontSize: 24 }} />
                    <IonCardTitle style={{ fontSize: 18 }}>{aviso.titulo}</IonCardTitle>
                  </div>
                  <IonButton fill="clear" color="danger" size="small" onClick={() => handleExcluirAviso(aviso.id)} style={{ marginLeft: 8 }}>
                    <IonIcon icon={trash} style={{ fontSize: 24 }} />
                  </IonButton>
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
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => setShowModal(true)}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
        
        <IonModal isOpen={showModal} onDidDismiss={() => setShowModal(false)}>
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
                  disabled={modalLoading}
                >
                  Salvar
                </IonButton>
                <IonButton
                  expand="block"
                  fill="outline"
                  onClick={limparFormulario}
                  style={{ 
                    flex: 1,
                    margin: 0,
                    '--padding-top': '2px',
                    '--padding-bottom': '2px',
                    height: '24px',
                    fontSize: '11px'
                  }}
                  disabled={modalLoading}
                >
                  Cancelar
                </IonButton>
              </div>
            </div>
          </div>
        </IonModal>

        <style>
          {`
            .input-small {
              --padding-top: 2px;
              --padding-bottom: 2px;
              --padding-start: 0;
              --padding-end: 0;
            }
            .input-small ion-label {
              margin-top: 2px;
              margin-bottom: 2px;
              font-size: 13px;
            }
          `}
        </style>
      </IonContent>
    </IonPage>
  );
};

export default CoordenadorAvisos; 
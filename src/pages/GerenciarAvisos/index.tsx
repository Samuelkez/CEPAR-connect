import React, { useState } from 'react';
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
  IonSelect,
  IonSelectOption,
  IonDatetime,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonGrid,
  IonRow,
  IonCol,
  IonChip,
  IonBadge,
} from '@ionic/react';
import {
  add,
  create,
  trash,
  warning,
  notifications,
  checkmark,
  calendar,
  school,
} from 'ionicons/icons';
import './styles.css';
import { avisosService } from '../../firebase/services';

interface Aviso {
  id: string;
  titulo: string;
  mensagem: string;
  tipo: 'geral' | 'urgente' | 'importante';
  data: string;
  status: 'ativo' | 'inativo';
}

const GerenciarAvisos: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingAviso, setEditingAviso] = useState<Aviso | null>(null);
  const [titulo, setTitulo] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [tipo, setTipo] = useState<'geral' | 'urgente' | 'importante'>('geral');
  const [data, setData] = useState('');
  const [avisos, setAvisos] = useState<Aviso[]>([]);

  React.useEffect(() => {
    const fetchAvisos = async () => {
      const lista = await avisosService.listar();
      setAvisos(lista as Aviso[]);
    };
    fetchAvisos();
  }, []);

  const handleSubmit = async () => {
    if (editingAviso) {
      // Atualizar aviso existente no banco
      await avisosService.atualizar(editingAviso.id, {
        titulo,
        mensagem,
        tipo,
        data,
        status: 'ativo',
      });
    } else {
      // Criar novo aviso no banco
      await avisosService.adicionar({
        titulo,
        mensagem,
        tipo,
        data,
        status: 'ativo',
        criadoPor: 'coordenador',
        destinatarios: [],
      });
    }
    // Atualiza lista
    const lista = await avisosService.listar();
    setAvisos(lista as Aviso[]);
    limparFormulario();
  };

  const editarAviso = (aviso: Aviso) => {
    setEditingAviso(aviso);
    setTitulo(aviso.titulo);
    setMensagem(aviso.mensagem);
    setTipo(aviso.tipo);
    setData(aviso.data);
    setShowModal(true);
  };

  const excluirAviso = async (id: string) => {
    await avisosService.excluir(id);
    const lista = await avisosService.listar();
    setAvisos(lista as Aviso[]);
  };

  const limparFormulario = () => {
    setEditingAviso(null);
    setTitulo('');
    setMensagem('');
    setTipo('geral');
    setData('');
    setShowModal(false);
  };

  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case 'urgente':
        return warning;
      case 'importante':
        return notifications;
      default:
        return checkmark;
    }
  };

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case 'urgente':
        return 'danger';
      case 'importante':
        return 'warning';
      default:
        return 'success';
    }
  };

  return (
    <>
      <div style={{ color: 'red', fontWeight: 'bold', fontSize: 32, textAlign: 'center', margin: 32 }}>TESTE DE COMUNICAÇÃO</div>
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': '#086c2c' }}>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/coordenador-dashboard" />
          </IonButtons>
          <IonTitle>Gerenciar Avisos</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonGrid>
          <IonRow>
            <IonCol size="12">
              <IonCard className="resumo-card">
                <IonCardHeader>
                  <IonCardTitle>Resumo de Avisos</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <div className="resumo-stats">
                    <div className="stat-item">
                      <IonBadge color="danger">
                        {avisos.filter(a => a.tipo === 'urgente').length}
                      </IonBadge>
                      <span>Urgentes</span>
                    </div>
                    <div className="stat-item">
                      <IonBadge color="warning">
                        {avisos.filter(a => a.tipo === 'importante').length}
                      </IonBadge>
                      <span>Importantes</span>
                    </div>
                    <div className="stat-item">
                      <IonBadge color="success">
                        {avisos.filter(a => a.tipo === 'geral').length}
                      </IonBadge>
                      <span>Gerais</span>
                    </div>
                  </div>
                </IonCardContent>
              </IonCard>
            </IonCol>
          </IonRow>
        </IonGrid>

        <IonList>
          {avisos.length === 0 ? (
            <IonItem lines="none">
              <IonLabel className="ion-text-center" style={{ width: '100%', color: '#888' }}>
                Sem avisos no momento
              </IonLabel>
            </IonItem>
          ) : (
            avisos.map(aviso => (
              <IonItem key={aviso.id} className="aviso-item">
                <IonIcon
                  icon={getTipoIcon(aviso.tipo)}
                  slot="start"
                  className={`tipo-icon ${aviso.tipo}`}
                />
                <IonLabel>
                  <h2>{aviso.titulo}</h2>
                  <p>{aviso.mensagem}</p>
                  <div className="aviso-meta">
                    <IonChip color="primary">
                      <IonIcon icon={calendar} />
                      <IonLabel>{new Date(aviso.data).toLocaleDateString('pt-BR')}</IonLabel>
                    </IonChip>
                  </div>
                </IonLabel>
                <IonButton fill="clear" onClick={() => editarAviso(aviso)}>
                  <IonIcon slot="icon-only" icon={create} />
                </IonButton>
                <IonButton
                  fill="clear"
                  color="danger"
                  onClick={() => excluirAviso(aviso.id)}
                >
                  <IonIcon slot="icon-only" icon={trash} />
                </IonButton>
              </IonItem>
            ))
          )}
        </IonList>

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
            <IonFabButton onClick={() => setShowModal(true)} style={{ '--background': '#086c2c', color: '#fff' }}>
              <IonIcon icon={add} style={{ color: '#fff !important', fontSize: '28px' }} />
          </IonFabButton>
        </IonFab>

        <IonModal isOpen={showModal} onDidDismiss={() => setShowModal(false)}>
          <IonHeader>
            <IonToolbar>
              <IonTitle>{editingAviso ? 'Editar Aviso' : 'Novo Aviso'}</IonTitle>
              <IonButtons slot="end">
                <IonButton className="modal-close-button" onClick={() => setShowModal(false)}>Cancelar</IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <div style={{ padding: '20px' }}>
              <IonItem>
                      <IonInput
                        label="Título"
                  labelPlacement="stacked"
                        value={titulo}
                        onIonChange={e => setTitulo(e.detail.value!)}
                        placeholder="Digite o título do aviso"
                      />
              </IonItem>

              <IonItem>
                      <IonTextarea
                        label="Mensagem"
                  labelPlacement="stacked"
                        value={mensagem}
                        onIonChange={e => setMensagem(e.detail.value!)}
                        placeholder="Digite a mensagem do aviso"
                        rows={4}
                      />
              </IonItem>

              <IonItem>
                      <IonSelect
                  label="Tipo de Aviso"
                  labelPlacement="stacked"
                        value={tipo}
                        onIonChange={e => setTipo(e.detail.value)}
                        placeholder="Selecione o tipo"
                      >
                        <IonSelectOption value="geral">Geral</IonSelectOption>
                        <IonSelectOption value="importante">Importante</IonSelectOption>
                        <IonSelectOption value="urgente">Urgente</IonSelectOption>
                      </IonSelect>
              </IonItem>

                      <IonItem>
                        <IonLabel position="stacked">Data</IonLabel>
                        <IonDatetime
                          value={data}
                          onIonChange={e => {
                            const value = e.detail.value;
                            setData(Array.isArray(value) ? value[0] : value || '');
                          }}
                        />
                      </IonItem>

              <div style={{ marginTop: '20px', display: 'flex', gap: '10px', flexDirection: 'column' }}>
                <IonButton 
                  expand="block" 
                  onClick={handleSubmit} 
                  style={{ 
                    '--background': '#086c2c',
                    '--color': 'white',
                    textTransform: 'uppercase',
                    fontWeight: 'bold'
                  }}
                >
                        {editingAviso ? 'Salvar Alterações' : 'Adicionar Aviso'}
                      </IonButton>

                <IonButton
                  expand="block"
                  fill="outline"
                  onClick={() => setShowModal(false)}
                  style={{ 
                    '--border-color': '#086c2c',
                    '--color': '#086c2c',
                    textTransform: 'uppercase',
                    fontWeight: 'bold'
                  }}
                >
                  Cancelar
                </IonButton>
              </div>
            </div>
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
    </>
  );
};

export default GerenciarAvisos;

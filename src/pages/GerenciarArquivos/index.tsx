import React, { useState, useEffect } from 'react';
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
  IonSpinner,
} from '@ionic/react';
import {
  document,
  folder,
  download,
  cloudUpload,
  trash,
} from 'ionicons/icons';
import './styles.css';

interface Arquivo {
  id: string;
  nome: string;
  tipo: string;
  tamanho: string;
  dataUpload: string;
  categoria: string;
  url: string;
}

const GerenciarArquivos: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [arquivos, setArquivos] = useState<Arquivo[]>([]);

  useEffect(() => {
    console.log('Componente GerenciarArquivos montado');
    // Simulando carregamento de dados
    setTimeout(() => {
      setArquivos([
        {
          id: '1',
          nome: 'Plano de Aulas.pdf',
          tipo: 'pdf',
          tamanho: '2.5 MB',
          dataUpload: '2024-03-20',
          categoria: 'Planejamento',
          url: '#',
        },
        {
          id: '2',
          nome: 'Lista de Presença.xlsx',
          tipo: 'excel',
          tamanho: '1.2 MB',
          dataUpload: '2024-03-21',
          categoria: 'Documentos',
          url: '#',
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log('Arquivo selecionado:', file.name);
      const novoArquivo: Arquivo = {
        id: Date.now().toString(),
        nome: file.name,
        tipo: file.type.split('/')[1],
        tamanho: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        dataUpload: new Date().toISOString().split('T')[0],
        categoria: 'Documentos',
        url: '#',
      };
      setArquivos(prevArquivos => [...prevArquivos, novoArquivo]);
    }
  };

  const excluirArquivo = (id: string) => {
    console.log('Excluindo arquivo:', id);
    setArquivos(prevArquivos => prevArquivos.filter(a => a.id !== id));
  };

  const getIconByTipo = (tipo: string) => {
    switch (tipo) {
      case 'pdf':
        return document;
      case 'excel':
      case 'xlsx':
        return document;
      default:
        return folder;
    }
  };

  console.log('Renderizando GerenciarArquivos, arquivos:', arquivos);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ '--background': '#086c2c' }}>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/coordenador/dashboard" />
          </IonButtons>
          <IonTitle>Gerenciar Arquivos</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        {loading ? (
          <div className="loading-container">
            <IonSpinner name="crescent" />
            <p>Carregando arquivos...</p>
          </div>
        ) : (
          <div className="arquivos-container">
            {arquivos.length === 0 ? (
              <div className="empty-state">
                <IonIcon icon={folder} className="empty-icon" />
                <p>Nenhum arquivo encontrado</p>
                <p className="subtitle">Faça upload de arquivos usando o botão abaixo</p>
              </div>
            ) : (
              <IonList>
                {arquivos.map(arquivo => (
                  <IonItem key={arquivo.id} className="arquivo-item">
                    <IonIcon
                      icon={getIconByTipo(arquivo.tipo)}
                      slot="start"
                      className="arquivo-icon"
                    />
                    <IonLabel>
                      <h2>{arquivo.nome}</h2>
                      <div className="arquivo-meta">
                        <span className="tamanho">{arquivo.tamanho}</span>
                        <span className="categoria">{arquivo.categoria}</span>
                        <span className="data-upload">
                          {new Date(arquivo.dataUpload).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                    </IonLabel>
                    <div className="arquivo-actions">
                      <IonButton fill="clear" color="primary">
                        <IonIcon slot="icon-only" icon={download} />
                      </IonButton>
                      <IonButton
                        fill="clear"
                        color="danger"
                        onClick={() => excluirArquivo(arquivo.id)}
                      >
                        <IonIcon slot="icon-only" icon={trash} />
                      </IonButton>
                    </div>
                  </IonItem>
                ))}
              </IonList>
            )}
          </div>
        )}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton>
            <input
              type="file"
              id="file-upload"
              style={{ display: 'none' }}
              onChange={handleUpload}
            />
            <label htmlFor="file-upload">
              <IonIcon icon={cloudUpload} />
            </label>
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default GerenciarArquivos; 
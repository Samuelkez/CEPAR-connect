import React, { useState, useEffect } from 'react';
import {
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonSelect,
  IonSelectOption,
  IonTextarea
} from '@ionic/react';
import { Aluno } from '../firebase/services';

interface FormularioAlunoProps {
  aluno?: Aluno;
  onSubmit: (aluno: Omit<Aluno, 'id'>) => Promise<void>;
  onCancel: () => void;
}

const FormularioAluno: React.FC<FormularioAlunoProps> = ({
  aluno,
  onSubmit,
  onCancel
}) => {
  const [formData, setFormData] = useState<Omit<Aluno, 'id'>>({
    nome: '',
    ra: '',
    turma: '',
    email: '',
    responsavelId: '',
    status: 'ativo',
    foto: ''
  });

  useEffect(() => {
    if (aluno) {
      setFormData({
        nome: aluno.nome,
        ra: aluno.ra,
        turma: aluno.turma,
        email: aluno.email || '',
        responsavelId: aluno.responsavelId,
        status: aluno.status,
        foto: aluno.foto || ''
      });
    }
  }, [aluno]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Erro ao salvar aluno:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <IonGrid>
        <IonRow>
          <IonCol size="12" sizeMd="6">
            <IonItem>
              <IonLabel position="stacked">Nome</IonLabel>
              <IonInput
                value={formData.nome}
                onIonChange={e => setFormData(prev => ({ ...prev, nome: e.detail.value || '' }))}
                required
              />
            </IonItem>
          </IonCol>
          <IonCol size="12" sizeMd="6">
            <IonItem>
              <IonLabel position="stacked">RA</IonLabel>
              <IonInput
                value={formData.ra}
                onIonChange={e => setFormData(prev => ({ ...prev, ra: e.detail.value || '' }))}
                required
              />
            </IonItem>
          </IonCol>
        </IonRow>

        <IonRow>
          <IonCol size="12" sizeMd="6">
            <IonItem>
              <IonLabel position="stacked">Turma</IonLabel>
              <IonSelect
                value={formData.turma}
                onIonChange={e => setFormData(prev => ({ ...prev, turma: e.detail.value }))}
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
          </IonCol>
          <IonCol size="12" sizeMd="6">
            <IonItem>
              <IonLabel position="stacked">Email</IonLabel>
              <IonInput
                type="email"
                value={formData.email}
                onIonChange={e => setFormData(prev => ({ ...prev, email: e.detail.value || '' }))}
              />
            </IonItem>
          </IonCol>
        </IonRow>

        <IonRow>
          <IonCol size="12" sizeMd="6">
            <IonItem>
              <IonLabel position="stacked">Status</IonLabel>
              <IonSelect
                value={formData.status}
                onIonChange={e => setFormData(prev => ({ ...prev, status: e.detail.value }))}
              >
                <IonSelectOption value="ativo">Ativo</IonSelectOption>
                <IonSelectOption value="inativo">Inativo</IonSelectOption>
              </IonSelect>
            </IonItem>
          </IonCol>
          <IonCol size="12" sizeMd="6">
            <IonItem>
              <IonLabel position="stacked">Foto URL</IonLabel>
              <IonInput
                type="url"
                value={formData.foto}
                onIonChange={e => setFormData(prev => ({ ...prev, foto: e.detail.value || '' }))}
              />
            </IonItem>
          </IonCol>
        </IonRow>

        <IonRow className="ion-margin-top">
          <IonCol>
            <IonButton expand="block" type="submit" color="primary">
              {aluno ? 'Atualizar' : 'Cadastrar'}
            </IonButton>
          </IonCol>
          <IonCol>
            <IonButton expand="block" color="medium" onClick={onCancel}>
              Cancelar
            </IonButton>
          </IonCol>
        </IonRow>
      </IonGrid>
    </form>
  );
};

export default FormularioAluno; 
import React from 'react';
import {
  IonContent,
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonBadge,
} from '@ionic/react';

const horarios = {
  segunda: [
    { horario: '07:30 - 08:20', materia: 'Matemática', turma: '1º A' },
    { horario: '08:20 - 09:10', materia: 'Matemática', turma: '1º B' },
    { horario: '09:30 - 10:20', materia: 'Física', turma: '2º A' },
    { horario: '10:20 - 11:10', materia: 'Física', turma: '2º B' },
  ],
  terca: [
    { horario: '07:30 - 08:20', materia: 'Matemática', turma: '2º A' },
    { horario: '08:20 - 09:10', materia: 'Matemática', turma: '2º B' },
    { horario: '09:30 - 10:20', materia: 'Física', turma: '1º A' },
    { horario: '10:20 - 11:10', materia: 'Física', turma: '1º B' },
  ],
  quarta: [
    { horario: '07:30 - 08:20', materia: 'Matemática', turma: '3º A' },
    { horario: '08:20 - 09:10', materia: 'Matemática', turma: '3º B' },
    { horario: '09:30 - 10:20', materia: 'Física', turma: '3º A' },
    { horario: '10:20 - 11:10', materia: 'Física', turma: '3º B' },
  ],
  quinta: [
    { horario: '07:30 - 08:20', materia: 'Matemática', turma: '1º A' },
    { horario: '08:20 - 09:10', materia: 'Matemática', turma: '2º A' },
    { horario: '09:30 - 10:20', materia: 'Física', turma: '3º A' },
    { horario: '10:20 - 11:10', materia: 'Física', turma: '1º B' },
  ],
  sexta: [
    { horario: '07:30 - 08:20', materia: 'Matemática', turma: '2º B' },
    { horario: '08:20 - 09:10', materia: 'Matemática', turma: '3º B' },
    { horario: '09:30 - 10:20', materia: 'Física', turma: '2º B' },
    { horario: '10:20 - 11:10', materia: 'Física', turma: '3º B' },
  ],
};

const diasSemana = [
  { dia: 'segunda', nome: 'Segunda-feira' },
  { dia: 'terca', nome: 'Terça-feira' },
  { dia: 'quarta', nome: 'Quarta-feira' },
  { dia: 'quinta', nome: 'Quinta-feira' },
  { dia: 'sexta', nome: 'Sexta-feira' },
];

const GerenciarHorarios: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/coordenador/dashboard" />
          </IonButtons>
          <IonTitle>Gerenciar Horários</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
              <IonGrid>
          {diasSemana.map(({ dia, nome }) => (
            <IonRow key={dia}>
              <IonCol>
                <IonCard>
                  <IonCardHeader>
                    <IonCardTitle>{nome}</IonCardTitle>
                  </IonCardHeader>
                  <IonCardContent>
                    {horarios[dia].map((aula, index) => (
                      <IonItem key={index} lines="full">
                        <IonLabel>
                          <h2>{aula.horario}</h2>
                          <p>{aula.materia}</p>
                        </IonLabel>
                        <IonBadge slot="end" color="primary">
                          {aula.turma}
                        </IonBadge>
                      </IonItem>
                    ))}
                  </IonCardContent>
                </IonCard>
                  </IonCol>
                </IonRow>
          ))}
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default GerenciarHorarios;

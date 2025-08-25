import React, { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonCard,
  IonCardContent,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonButtons,
  IonBackButton
} from '@ionic/react';
import { timeOutline, bookOutline, calculatorOutline, globeOutline, colorPaletteOutline, fitnessOutline } from 'ionicons/icons';

const diasSemana = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'];
const horarios = ['07:30', '08:20', '09:10', '10:00', '10:50', '11:40', '13:30', '14:20', '15:10', '16:00'];

const materias = [
  { nome: 'Matemática', icone: calculatorOutline, cor: '#FF5722' },
  { nome: 'Português', icone: bookOutline, cor: '#2196F3' },
  { nome: 'História', icone: globeOutline, cor: '#4CAF50' },
  { nome: 'Artes', icone: colorPaletteOutline, cor: '#9C27B0' },
  { nome: 'Educação Física', icone: fitnessOutline, cor: '#FFC107' }
];

const gradeHorarios = {
  'Segunda': [
    { materia: 'Matemática', horario: '07:30' },
    { materia: 'Português', horario: '08:20' },
    { materia: 'História', horario: '09:10' },
    { materia: 'Artes', horario: '10:00' },
    { materia: 'Educação Física', horario: '10:50' }
  ],
  'Terça': [
    { materia: 'Português', horario: '07:30' },
    { materia: 'Matemática', horario: '08:20' },
    { materia: 'História', horario: '09:10' },
    { materia: 'Educação Física', horario: '10:00' },
    { materia: 'Artes', horario: '10:50' }
  ],
  'Quarta': [
    { materia: 'História', horario: '07:30' },
    { materia: 'Português', horario: '08:20' },
    { materia: 'Matemática', horario: '09:10' },
    { materia: 'Artes', horario: '10:00' },
    { materia: 'Educação Física', horario: '10:50' }
  ],
  'Quinta': [
    { materia: 'Matemática', horario: '07:30' },
    { materia: 'História', horario: '08:20' },
    { materia: 'Português', horario: '09:10' },
    { materia: 'Educação Física', horario: '10:00' },
    { materia: 'Artes', horario: '10:50' }
  ],
  'Sexta': [
    { materia: 'Português', horario: '07:30' },
    { materia: 'Matemática', horario: '08:20' },
    { materia: 'História', horario: '09:10' },
    { materia: 'Artes', horario: '10:00' },
    { materia: 'Educação Física', horario: '10:50' }
  ]
};

const aulasSemana = [
  {
    dia: 'Segunda-feira',
    aulas: [
      { horario: '07:30 - 08:20', materia: 'Matemática', turma: '1º A' },
      { horario: '08:20 - 09:10', materia: 'Matemática', turma: '1º B' },
      { horario: '09:30 - 10:20', materia: 'Física', turma: '2º A' },
      { horario: '10:20 - 11:10', materia: 'Física', turma: '2º B' }
    ]
  },
  {
    dia: 'Terça-feira',
    aulas: [
      { horario: '07:30 - 08:20', materia: 'Matemática', turma: '2º A' },
      { horario: '08:20 - 09:10', materia: 'Matemática', turma: '2º B' },
      { horario: '09:30 - 10:20', materia: 'Física', turma: '1º A' },
      { horario: '10:20 - 11:10', materia: 'Física', turma: '1º B' }
    ]
  }
  // Adicione os outros dias conforme necessário
];

const ResponsavelHorarios: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/responsavel/dashboard" />
          </IonButtons>
          <IonTitle>Horários</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding" style={{ background: '#fafbfc' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '16px 0' }}>
          {aulasSemana.map((dia, idx) => (
            <div key={dia.dia} style={{
              background: '#f5f6fa',
              borderRadius: 16,
              boxShadow: '0 2px 8px 0 rgba(60,60,60,0.07)',
              marginBottom: 32,
              padding: '32px 0 24px 0',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              border: '1.5px solid #e0e0e0'
            }}>
              <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 24, textAlign: 'center' }}>{dia.dia}</div>
              <div style={{ width: '100%', maxWidth: 500 }}>
                {dia.aulas.map((aula, i) => (
                  <div key={i} style={{
                    background: '#f7f8fa',
                    borderRadius: 10,
                    boxShadow: '0 1px 4px 0 rgba(60,60,60,0.04)',
                    marginBottom: 14,
                    display: 'flex',
                    alignItems: 'center',
                    padding: '16px 20px',
                    border: '1.5px solid #e0e0e0',
                    justifyContent: 'space-between'
                  }}>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 15 }}>{aula.horario}</div>
                      <div style={{ color: '#444', fontSize: 15 }}>{aula.materia}</div>
                    </div>
                    <div style={{ marginLeft: 16 }}>
                      <span style={{
                        background: '#207c3a',
                        color: '#fff',
                        borderRadius: 8,
                        padding: '6px 18px',
                        fontWeight: 600,
                        fontSize: 15
                      }}>{aula.turma}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default ResponsavelHorarios; 
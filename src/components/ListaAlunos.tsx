import React, { useEffect } from 'react';
import { IonList, IonItem, IonLabel, IonAvatar, IonSkeletonText, IonIcon } from '@ionic/react';
import { personOutline } from 'ionicons/icons';
import { useAlunos } from '../hooks/useAlunos';
import { Aluno } from '../firebase/services';

interface ListaAlunosProps {
  responsavelId?: string;
  onAlunoClick?: (aluno: Aluno) => void;
}

const ListaAlunos: React.FC<ListaAlunosProps> = ({ responsavelId, onAlunoClick }) => {
  const { alunos, loading, error, carregarAlunos, carregarAlunosPorResponsavel } = useAlunos();

  useEffect(() => {
    if (responsavelId) {
      carregarAlunosPorResponsavel(responsavelId);
    } else {
      carregarAlunos();
    }
  }, [responsavelId]);

  if (error) {
    return (
      <div className="ion-padding">
        <p className="ion-text-center ion-text-danger">
          Erro ao carregar alunos: {error.message}
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <IonList>
        {[1, 2, 3].map((i) => (
          <IonItem key={i}>
            <IonAvatar slot="start">
              <IonSkeletonText animated />
            </IonAvatar>
            <IonLabel>
              <IonSkeletonText animated style={{ width: '60%' }} />
              <IonSkeletonText animated style={{ width: '40%' }} />
            </IonLabel>
          </IonItem>
        ))}
      </IonList>
    );
  }

  if (alunos.length === 0) {
    return (
      <div className="ion-padding">
        <p className="ion-text-center">
          Nenhum aluno encontrado.
        </p>
      </div>
    );
  }

  return (
    <IonList>
      {alunos.map((aluno) => (
        <IonItem
          key={aluno.id}
          button
          onClick={() => onAlunoClick?.(aluno)}
        >
          <IonAvatar slot="start">
            {aluno.foto ? (
              <img src={aluno.foto} alt={aluno.nome} />
            ) : (
              <IonIcon icon={personOutline} size="large" />
            )}
          </IonAvatar>
          <IonLabel>
            <h2>{aluno.nome}</h2>
            <p>RA: {aluno.ra} • Turma: {aluno.turma}</p>
          </IonLabel>
        </IonItem>
      ))}
    </IonList>
  );
};

export default ListaAlunos; 
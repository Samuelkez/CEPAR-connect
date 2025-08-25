import { IonRouterOutlet } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route, Redirect } from 'react-router-dom';
import ResponsaveisLogin from '../pages/ResponsaveisLogin';

const AppRouter: React.FC = () => {
  return (
    <IonReactRouter>
      <IonRouterOutlet>
        <Route exact path="/responsaveis/login" component={ResponsaveisLogin} />
        <Route exact path="/">
          <Redirect to="/responsaveis/login" />
        </Route>
      </IonRouterOutlet>
    </IonReactRouter>
  );
};

export default AppRouter; 
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Route } from 'react-router-dom';
import ResponsaveisLogin from './pages/ResponsaveisLogin';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonRouterOutlet>
        <Route exact path="/responsaveis/login" component={ResponsaveisLogin} />
      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App; 
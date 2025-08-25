import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonRouterOutlet,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';

import Login from './pages/Login';
import ResponsavelLogin from './pages/ResponsavelLogin';
import TesteResponsavel from './pages/TesteResponsavel';
import ProfessorLogin from './pages/ProfessorLogin';
import CoordenadorLogin from './pages/CoordenadorLogin';
import AlunoLogin from './pages/AlunoLogin';
import RecuperarSenha from './pages/RecuperarSenha';
import ProfessorDashboard from './pages/ProfessorDashboard/index';
import CoordenadorDashboard from './pages/CoordenadorDashboard';
import ProfessorNotificacoes from './pages/ProfessorNotificacoes';
import Horarios from './pages/Horarios';
import Avisos from './pages/Avisos';
import ResponsaveisDashboard from './pages/ResponsaveisDashboard';
import ResponsavelNotificacoes from './pages/ResponsavelNotificacoes';
import ResponsavelHorarios from './pages/ResponsavelHorarios';
import ResponsavelAvisos from './pages/ResponsavelAvisos';
import ResponsavelJustificativas from './pages/ResponsavelJustificativas';
import CoordenadorNotificacoes from './pages/CoordenadorNotificacoes';
import CoordenadorAvisos from './pages/CoordenadorAvisos';
import GerenciarHorarios from './pages/GerenciarHorarios';
import GerenciarJustificativas from './pages/GerenciarJustificativas';
import Teste from './pages/Teste';
import GerenciarNotificacoes from './pages/GerenciarNotificacoes';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import './theme/variables.css';
import './theme/global.css';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonRouterOutlet>
        <Route exact path="/" render={() => <Redirect to="/login" />} />
        <Route exact path="/login" component={Login} />
        <Route exact path="/responsavel/login" component={ResponsavelLogin} />
        <Route exact path="/teste-responsavel" component={TesteResponsavel} />
        <Route exact path="/professor/login" component={ProfessorLogin} />
        <Route exact path="/coordenador/login" component={CoordenadorLogin} />
        <Route exact path="/aluno/login" component={AlunoLogin} />
        <Route exact path="/recuperar-senha" component={RecuperarSenha} />
        <Route exact path="/professor/dashboard" component={ProfessorDashboard} />
        <Route exact path="/coordenador/dashboard" component={CoordenadorDashboard} />
        <Route exact path="/professor/notificacoes" component={ProfessorNotificacoes} />
        <Route exact path="/professor/horarios" component={Horarios} />
        <Route exact path="/professor/avisos" component={Avisos} />
        <Route exact path="/responsavel/dashboard" component={ResponsaveisDashboard} />
        <Route exact path="/responsavel/notificacoes" component={ResponsavelNotificacoes} />
        <Route exact path="/responsavel/horarios" component={ResponsavelHorarios} />
        <Route exact path="/responsavel/avisos" component={ResponsavelAvisos} />
        <Route exact path="/responsavel/justificativas" component={ResponsavelJustificativas} />
        <Route exact path="/coordenador/notificacoes" component={CoordenadorNotificacoes} />
        <Route exact path="/coordenador/avisos" component={CoordenadorAvisos} />
        <Route exact path="/coordenador/horarios" component={GerenciarHorarios} />
        <Route exact path="/coordenador/justificativas" component={GerenciarJustificativas} />
        <Route exact path="/teste" component={Teste} />
        <Route exact path="/coordenador/gerenciar-notificacoes" component={GerenciarNotificacoes} />
      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App;

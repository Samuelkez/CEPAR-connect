import { RouteConfig } from '../types/routes';

export const publicRoutes: RouteConfig[] = [
  {
    path: '/login',
    component: 'Login',
    exact: true
  },
  {
    path: '/responsaveis/login',
    component: 'ResponsaveisLogin',
    exact: true
  },
  {
    path: '/professor/login',
    component: 'ProfessorLogin',
    exact: true
  },
  {
    path: '/coordenador/login',
    component: 'CoordenadorLogin',
    exact: true
  },
  {
    path: '/aluno/login',
    component: 'AlunoLogin',
    exact: true
  },
  {
    path: '/recuperar-senha',
    component: 'RecuperarSenha',
    exact: true
  }
];

export const protectedRoutes: RouteConfig[] = [
  // Rotas do Responsável
  {
    path: '/responsavel/dashboard',
    component: 'ResponsavelDashboard',
    userType: 'responsavel',
    exact: true
  },
  {
    path: '/responsavel/notificacoes',
    component: 'ResponsavelNotificacoes',
    userType: 'responsavel',
    exact: true
  },
  {
    path: '/responsavel/perfil',
    component: 'Perfil',
    userType: 'responsavel',
    exact: true
  },

  // Rotas do Professor
  {
    path: '/professor/dashboard',
    component: 'ProfessorDashboard',
    userType: 'professor',
    exact: true
  },
  {
    path: '/professor/notificacoes',
    component: 'ProfessorNotificacoes',
    userType: 'professor',
    exact: true
  },
  {
    path: '/professor/perfil',
    component: 'Perfil',
    userType: 'professor',
    exact: true
  },

  // Rotas do Coordenador
  {
    path: '/coordenador/dashboard',
    component: 'CoordenadorDashboard',
    userType: 'coordenador',
    exact: true
  },
  {
    path: '/coordenador/notificacoes',
    component: 'CoordenadorNotificacoes',
    userType: 'coordenador',
    exact: true
  },
  {
    path: '/coordenador/perfil',
    component: 'Perfil',
    userType: 'coordenador',
    exact: true
  },
  {
    path: '/coordenador/alunos',
    component: 'GerenciarAlunos',
    userType: 'coordenador',
    exact: true
  }
]; 
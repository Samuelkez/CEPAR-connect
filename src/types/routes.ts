export interface RouteConfig {
  path: string;
  component: string;
  userType?: 'responsavel' | 'professor' | 'coordenador';
  exact?: boolean;
} 
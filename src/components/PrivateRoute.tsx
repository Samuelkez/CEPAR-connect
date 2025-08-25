import React from 'react';
import { Route, Redirect, RouteProps } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { IonLoading } from '@ionic/react';

interface PrivateRouteProps extends RouteProps {
  component: React.ComponentType<any>;
  userType?: string;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ 
  component: Component, 
  userType,
  ...rest 
}) => {
  const { user, loading } = useAuth();

  return (
    <Route
      {...rest}
      render={props => {
        if (loading) {
          return <IonLoading isOpen={true} message="Carregando..." />;
        }

        if (!user) {
          return <Redirect to={{ pathname: '/home', state: { from: props.location } }} />;
        }

        if (userType && user.tipo !== userType) {
          return <Redirect to={{ pathname: '/home', state: { from: props.location } }} />;
        }

        return <Component {...props} />;
      }}
    />
  );
};

export default PrivateRoute; 
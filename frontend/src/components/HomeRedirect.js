import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/** Sends / and /home to the correct landing page */
const HomeRedirect = () => {
  const { token, loading } = useAuth();

  if (loading) {
    return <div className="flex items-center justify-center py-24">Loading...</div>;
  }

  return <Navigate to={token ? '/dashboard' : '/courses'} replace />;
};

export default HomeRedirect;

import { useAuth } from '@/lib/AuthContext';
import GracefulSignIn from '@/components/GracefulSignIn';

export default function RequireAuth({ children, message }) {
    const { isAuthenticated, isLoadingAuth } = useAuth();

    // Still loading — show nothing (the parent App handles the rope transition)
    if (isLoadingAuth) return null;

    if (!isAuthenticated) {
        return <GracefulSignIn message={message} />;
    }

    return children;
}
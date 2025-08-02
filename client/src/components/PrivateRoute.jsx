import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

function PrivateRoute({ children }) {
    const { token } = useSelector((state) => state.auth)

    if (!token) {
        // Rediriger vers la page de connexion si l'utilisateur n'est pas connecté
        return <Navigate to="/sign-in" replace />
    }

    return children
}

export default PrivateRoute
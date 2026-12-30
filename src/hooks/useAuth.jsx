import { useContext } from "react"
import { AuthContext } from "../Context/AuthContextValue"

/*
    Hook para acceder al contexto de autenticacion desde cualquier componente.
    Debe usarse dentro de <AuthContextProvider>.
*/
export default function useAuth() {
    const contexto = useContext(AuthContext)

    if (!contexto) {
        throw new Error("useAuth debe usarse dentro de AuthContextProvider")
    }

    return contexto
}

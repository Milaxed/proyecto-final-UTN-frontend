import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import useAuth from '../../hooks/useAuth'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { crearEspacio } from '../../services/workspaceService'
import './CreateWorkspaceScreen.css'

export default function CreateWorkspaceScreen() {
    const navigate = useNavigate()
    const { access_token } = useAuth()
    const { formState, onChangeInput } = useForm({
        title: '',
        description: ''
    })
    const { loading, error, response, sendRequest } = useRequest()

    function handleSubmit(event) {
        event.preventDefault()
        sendRequest(() => crearEspacio(access_token, formState.title, formState.description))
    }

    useEffect(() => {
        if (response && response.ok) {
            navigate('/home')
        }
    }, [response, navigate])

    return (
        <div className="create-workspace-screen">
            <header className="create-workspace-header">
                <Link className="create-workspace-brand" to="/home" aria-label="Slack">
                    <svg
                        className="create-workspace-logo"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 122.8 122.8"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <path
                            d="M25.8 77.6c0 7.1-5.8 12.9-12.9 12.9S0 84.7 0 77.6s5.8-12.9 12.9-12.9h12.9v12.9zm6.5 0c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9v32.3c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V77.6z"
                            fill="#E01E5A"
                        />
                        <path
                            d="M45.2 25.8c-7.1 0-12.9-5.8-12.9-12.9S38.1 0 45.2 0s12.9 5.8 12.9 12.9v12.9H45.2zm0 6.5c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H12.9C5.8 58.1 0 52.3 0 45.2s5.8-12.9 12.9-12.9h32.3z"
                            fill="#36C5F0"
                        />
                        <path
                            d="M97 45.2c0-7.1 5.8-12.9 12.9-12.9s12.9 5.8 12.9 12.9-5.8 12.9-12.9 12.9H97V45.2zm-6.5 0c0 7.1-5.8 12.9-12.9 12.9s-12.9-5.8-12.9-12.9V12.9C64.7 5.8 70.5 0 77.6 0s12.9 5.8 12.9 12.9v32.3z"
                            fill="#2EB67D"
                        />
                        <path
                            d="M77.6 97c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9-12.9-5.8-12.9-12.9V97h12.9zm0-6.5c-7.1 0-12.9-5.8-12.9-12.9s5.8-12.9 12.9-12.9h32.3c7.1 0 12.9 5.8 12.9 12.9s-5.8 12.9-12.9 12.9H77.6z"
                            fill="#ECB22E"
                        />
                    </svg>
                    <span className="create-workspace-wordmark">slack</span>
                </Link>

                <Link className="create-workspace-back" to="/home">
                    ← Volver a inicio
                </Link>
            </header>

            <main className="create-workspace-container">
                <h1 className="create-workspace-title">Crear un nuevo espacio de trabajo</h1>
                <p className="create-workspace-subtitle">
                    Elige un nombre para tu equipo o proyecto.
                </p>

                <form className="create-workspace-form" onSubmit={handleSubmit}>
                    <div className="create-workspace-field">
                        <label className="create-workspace-label" htmlFor="title">
                            Nombre del espacio
                        </label>
                        <input
                            className="create-workspace-input"
                            type="text"
                            id="title"
                            name="title"
                            placeholder="Ej: UTN Backend, Mi Equipo..."
                            required
                            value={formState.title}
                            onChange={onChangeInput}
                        />
                    </div>

                    <div className="create-workspace-field">
                        <label className="create-workspace-label" htmlFor="description">
                            Descripción (opcional)
                        </label>
                        <input
                            className="create-workspace-input"
                            type="text"
                            id="description"
                            name="description"
                            placeholder="¿De qué trata este espacio?"
                            value={formState.description}
                            onChange={onChangeInput}
                        />
                    </div>

                    {error && !loading && (
                        <p className="create-workspace-alert" role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        className="create-workspace-submit"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Creando espacio…' : 'Crear espacio de trabajo'}
                    </button>
                </form>
            </main>
        </div>
    )
}

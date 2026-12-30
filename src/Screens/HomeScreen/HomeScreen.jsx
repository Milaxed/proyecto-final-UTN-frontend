import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import useAuth from '../../hooks/useAuth'
import useRequest from '../../hooks/useRequest'
import { obtenerEspacios } from '../../services/workspaceService'
import './HomeScreen.css'

const AVATAR_COLORS = [
    '#611F69',
    '#1264A3',
    '#007A5A',
    '#E01E5A',
    '#D97706',
    '#3F0E40'
]

function obtenerIniciales(titulo = '') {
    const palabras = titulo.trim().split(/\s+/).filter(Boolean)
    if (palabras.length === 0) return 'S'
    if (palabras.length === 1) return palabras[0].slice(0, 2).toUpperCase()
    return (palabras[0][0] + palabras[1][0]).toUpperCase()
}

function obtenerColorAvatar(titulo = '', index = 0) {
    if (!titulo) return AVATAR_COLORS[index % AVATAR_COLORS.length]
    let hash = 0
    for (let i = 0; i < titulo.length; i++) {
        hash = titulo.charCodeAt(i) + ((hash << 5) - hash)
    }
    return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

export default function HomeScreen() {
    const navigate = useNavigate()
    const { access_token, user, cerrarSesion } = useAuth()
    const { loading, response, error, sendRequest } = useRequest()

    useEffect(() => {
        if (access_token) {
            sendRequest(() => obtenerEspacios(access_token))
        }
    }, [access_token, sendRequest])

    function handleCerrarSesion() {
        cerrarSesion()
        navigate('/login')
    }

    function handleReintentar() {
        if (access_token) {
            sendRequest(() => obtenerEspacios(access_token))
        }
    }

    const workspaces = response?.data?.workspaces || []
    const isInitialLoading = loading || (response === null && error === null)

    return (
        <div className="home-screen">
            <div className="home-hero">
                <header className="home-navbar">
                    <Link to="/home" className="home-brand" aria-label="Slack inicio">
                        <svg
                            className="home-logo"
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
                        <span className="home-wordmark">slack</span>
                    </Link>

                    <div className="home-navbar-actions">
                        <button
                            type="button"
                            className="home-nav-btn home-nav-btn--outline"
                            onClick={handleCerrarSesion}
                        >
                            Cerrar sesión
                        </button>
                        <button
                            type="button"
                            className="home-nav-btn home-nav-btn--solid"
                            onClick={() => navigate('/create-workspace')}
                        >
                            Crear nuevos espacios
                        </button>
                    </div>
                </header>

                <div className="home-greeting">
                    <h1 className="home-greeting-title">
                        ¡Hola de nuevo{user?.nombre ? `, ${user.nombre}` : ''}! <span aria-hidden="true">👋</span>
                    </h1>
                    <p className="home-greeting-subtitle">
                        Elige un espacio de trabajo para comenzar.
                    </p>
                </div>

                <svg
                    className="home-hero-curve"
                    viewBox="0 0 1440 90"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        d="M0,18 C380,88 1060,88 1440,18 L1440,90 L0,90 Z"
                        fill="#ffffff"
                    />
                </svg>
            </div>

            <main className="home-main">
                <section
                    className="home-workspaces-section"
                    aria-labelledby="mis-espacios-heading"
                >
                    <div className="home-section-header">
                        <svg
                            className="home-section-icon"
                            viewBox="0 0 20 20"
                            fill="none"
                            aria-hidden="true"
                        >
                            <rect x="2.5" y="2.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
                            <rect x="11.5" y="2.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
                            <rect x="2.5" y="11.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
                            <rect x="11.5" y="11.5" width="6" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
                        </svg>
                        <h2 id="mis-espacios-heading" className="home-section-title">
                            Mis espacios de trabajo
                        </h2>
                    </div>

                    <div className="home-card">
                        <div className="home-card-tabs">
                            <span className="home-card-tab">Espacios de trabajo</span>
                        </div>

                        <div className="home-card-body">
                            {isInitialLoading && (
                                <div className="home-state-box" role="status" aria-live="polite">
                                    <div className="home-skeleton-list" aria-hidden="true">
                                        <div className="home-skeleton-row" />
                                        <div className="home-skeleton-row" />
                                    </div>
                                    <p className="home-state-text">Cargando tus espacios de trabajo…</p>
                                </div>
                            )}

                            {!isInitialLoading && error && (
                                <div className="home-error-box" role="alert">
                                    <p className="home-error-text">{error}</p>
                                    <button
                                        type="button"
                                        className="home-retry-btn"
                                        onClick={handleReintentar}
                                    >
                                        Reintentar
                                    </button>
                                </div>
                            )}

                            {!isInitialLoading && !error && workspaces.length === 0 && (
                                <div className="home-empty-state">
                                    <p className="home-empty-message">
                                        Aun no tienes espacios de trabajo
                                    </p>
                                    <p className="home-empty-hint">
                                        Crea un espacio para organizar tus canales, mensajes y equipo.
                                    </p>
                                    <button
                                        type="button"
                                        className="home-empty-cta"
                                        onClick={() => navigate('/create-workspace')}
                                    >
                                        Crear nuevos espacios
                                    </button>
                                </div>
                            )}

                            {!isInitialLoading && !error && workspaces.length > 0 && (
                                <>
                                    <p className="home-list-caption">Listo para iniciar</p>
                                    <ul className="home-workspace-list">
                                        {workspaces.map((workspace, index) => {
                                            const cantidad = workspace.cantidad_miembros ?? 0
                                            const etiquetaMiembros = cantidad === 1 ? '1 miembro' : `${cantidad} miembros`
                                            const avatarColor = obtenerColorAvatar(workspace.titulo, index)

                                            return (
                                                <li key={workspace._id} className="home-workspace-item">
                                                    <button
                                                        type="button"
                                                        className="home-workspace-row"
                                                        onClick={() => navigate(`/workspace/${workspace._id}`)}
                                                    >
                                                        <div className="home-workspace-left">
                                                            <div
                                                                className="home-workspace-avatar"
                                                                style={{ backgroundColor: avatarColor }}
                                                                aria-hidden="true"
                                                            >
                                                                {obtenerIniciales(workspace.titulo)}
                                                            </div>
                                                            <div className="home-workspace-info">
                                                                <span className="home-workspace-name">
                                                                    {workspace.titulo}
                                                                </span>
                                                                <span className="home-workspace-members">
                                                                    <svg
                                                                        className="home-member-icon"
                                                                        viewBox="0 0 20 20"
                                                                        fill="currentColor"
                                                                        aria-hidden="true"
                                                                    >
                                                                        <path d="M10 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm0 2c-3.33 0-6 1.67-6 3.75V17h12v-1.25C16 13.67 13.33 12 10 12Z" />
                                                                    </svg>
                                                                    <span>{etiquetaMiembros}</span>
                                                                </span>
                                                            </div>
                                                        </div>

                                                        <span className="home-workspace-launch">
                                                            <span>Iniciar</span>
                                                            <svg
                                                                className="home-launch-arrow"
                                                                viewBox="0 0 20 20"
                                                                fill="none"
                                                                aria-hidden="true"
                                                            >
                                                                <path
                                                                    d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
                                                                    stroke="currentColor"
                                                                    strokeWidth="1.8"
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                />
                                                            </svg>
                                                        </span>
                                                    </button>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </>
                            )}
                        </div>

                        <div className="home-card-footer">
                            <button
                                type="button"
                                className="home-create-btn"
                                onClick={() => navigate('/create-workspace')}
                            >
                                Crear nuevos espacios
                            </button>
                            {user?.email && (
                                <p className="home-account-hint">
                                    Sesión iniciada como <strong>{user.email}</strong>
                                </p>
                            )}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}

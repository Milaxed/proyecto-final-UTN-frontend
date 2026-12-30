import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import { login } from '../../services/authService'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import useAuth from '../../hooks/useAuth'
import './LoginScreen.css'
export default function LoginScreen() {
    const navigate = useNavigate()
    const { iniciarSesion } = useAuth()

    const { formState, onChangeInput } = useForm({
        email: '',
        password: ''
    })
    
    const {loading, error, response, sendRequest} = useRequest()

    function handleSubmit(event) {
        event.preventDefault()
        sendRequest(
            () => {
                return  login(formState.email, formState.password)
            }
        )
    }

    console.log('Estado de respuesta',response)

    useEffect(
        () => {
            if(response && response.ok){
                /* 
                Guardamos el token en localStorage y en el contexto global:
                localStorage lo memoriza el navegador (sobrevive a recargar la pagina)
                y el contexto lo comparten todos los componentes de la app
                */
                iniciarSesion(response.data.access_token)
                //Redirecciona a home
                navigate('/home')
            }
        },
        [response, iniciarSesion, navigate]
    )
    return (
        <div className="login-screen">
            <header className="login-header">
                <div className="login-brand" aria-label="Slack">
                    <svg
                        className="login-logo"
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
                    <span className="login-wordmark">slack</span>
                </div>

                <div className="login-header-cta">
                    <span className="login-header-prompt">¿Es tu primera vez en Slack?</span>
                    <Link className="login-header-link" to="/register">
                        Crear una cuenta
                    </Link>
                </div>
            </header>

            <main className="login-container">
                <div className="login-heading">
                    <h1 className="login-title">
                        Escribe tu correo electrónico para iniciar sesión
                    </h1>
                    <p className="login-subtitle">
                        Ingresa tu correo y contraseña para acceder a tu cuenta.
                    </p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="login-field">
                        <label className="login-label" htmlFor="email">
                            Correo electrónico
                        </label>
                        <input
                            className="login-input"
                            type="email"
                            id="email"
                            name="email"
                            placeholder="nombre@work-email.com"
                            autoComplete="email"
                            required
                            value={formState.email}
                            onChange={onChangeInput}
                        />
                    </div>

                    <div className="login-field">
                        <label className="login-label" htmlFor="password">
                            Contraseña
                        </label>
                        <input
                            className="login-input"
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Ingresa tu contraseña"
                            autoComplete="current-password"
                            required
                            value={formState.password}
                            onChange={onChangeInput}
                        />
                    </div>

                    {response && !loading && (
                        <p className="login-alert login-alert--success" role="status" aria-live="polite">
                            Inicio de sesión exitoso
                        </p>
                    )}

                    {error && !loading && (
                        <p className="login-alert login-alert--error" role="alert" aria-live="assertive">
                            {error}
                        </p>
                    )}

                    <button className="login-button" type="submit" disabled={loading}>
                        {loading ? 'Iniciando sesión…' : 'Iniciar sesión'}
                    </button>
                </form>

                <div className="login-footer">
                    <p className="login-footer-text">¿Olvidaste tu contraseña?</p>
                    <Link className="login-link" to="/forgot-password">
                        Recuperar contraseña
                    </Link>
                    <p className="login-footer-text">¿Aún no pudiste validar tu correo electrónico?</p>
                    <Link className="login-link" to="/resend-verification-email">
                        Reenviar correo de verificación
                    </Link>
                </div>
            </main>
        </div>
    )
}
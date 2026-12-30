import { Link } from 'react-router'
import useForm from '../../hooks/useForm'
import { register } from '../../services/authService'
import useRequest from '../../hooks/useRequest'
import './RegisterScreen.css'

export default function RegisterScreen() {
  const { formState, onChangeInput } = useForm({
    name: '',
    email: '',
    password: '',
  })

  const { loading, response, error, sendRequest } = useRequest()

  function handleSubmitRegister(event) {
    event.preventDefault()

    sendRequest(() => {
      return register(formState.name, formState.email, formState.password)
    })
  }

  return (
    <div className="register-screen">
      <header className="register-brand" aria-label="Slack">
        <svg
          className="register-logo"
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
        <span className="register-wordmark">slack</span>
      </header>

      <main className="register-container">
        <div className="register-heading">
          <h1 className="register-title">Primero, crea tu cuenta</h1>
          <p className="register-subtitle">
            Te sugerimos que uses la{' '}
            <strong>dirección de correo electrónico que usas en el trabajo.</strong>
          </p>
        </div>

        <form className="register-form" onSubmit={handleSubmitRegister}>
          <div className="register-field">
            <label className="register-label" htmlFor="name">
              Nombre completo
            </label>
            <input
              className="register-input"
              type="text"
              id="name"
              name="name"
              placeholder="Tu nombre"
              autoComplete="name"
              required
              value={formState.name}
              onChange={onChangeInput}
            />
          </div>

          <div className="register-field">
            <label className="register-label" htmlFor="email">
              Correo electrónico
            </label>
            <input
              className="register-input"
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

          <div className="register-field">
            <label className="register-label" htmlFor="password">
              Contraseña
            </label>
            <input
              className="register-input"
              type="password"
              id="password"
              name="password"
              placeholder="Mínimo 8 caracteres"
              autoComplete="new-password"
              required
              minLength={8}
              value={formState.password}
              onChange={onChangeInput}
            />
          </div>

          {response && !loading && (
            <p className="register-alert register-alert--success" role="status" aria-live="polite">
              ¡Cuenta creada! Revisa tu correo electrónico para verificar tu cuenta antes de iniciar sesión.
            </p>
          )}

          {error && !loading && (
            <p className="register-alert register-alert--error" role="alert" aria-live="assertive">
              {error}
            </p>
          )}

          <button className="register-button" type="submit" disabled={loading}>
            {loading ? 'Creando cuenta…' : 'Continuar'}
          </button>
        </form>

        <div className="register-footer">
          <p className="register-footer-text">¿Ya estás registrado?</p>
          <Link className="register-link" to="/login">
            Iniciar sesión
          </Link>
        </div>
      </main>
    </div>
  )
}

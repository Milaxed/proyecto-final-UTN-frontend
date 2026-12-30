import { Link } from 'react-router'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { forgotPassword } from '../../services/authService'
import './ForgotPasswordScreen.css'

export default function ForgotPasswordScreen() {
  const { formState, onChangeInput } = useForm({
    email: '',
  })

  const { loading, response, error, sendRequest } = useRequest()

  function handleSubmit(event) {
    event.preventDefault()

    sendRequest(() => {
      return forgotPassword(formState.email)
    })
  }

  return (
    <div className="forgot-screen">
      <header className="forgot-brand" aria-label="Slack">
        <svg
          className="forgot-logo"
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
        <span className="forgot-wordmark">slack</span>
      </header>

      <main className="forgot-container">
        <div className="forgot-heading">
          <h1 className="forgot-title">¿Has olvidado tu contraseña?</h1>
          <p className="forgot-subtitle">
            Ingresa tu correo electrónico y te enviaremos un{' '}
            <strong>enlace para restablecer tu contraseña.</strong>
          </p>
        </div>

        <form className="forgot-form" onSubmit={handleSubmit}>
          <div className="forgot-field">
            <label className="forgot-label" htmlFor="email">
              Correo electrónico
            </label>
            <input
              className="forgot-input"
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

          {response && !loading && (
            <p className="forgot-alert forgot-alert--success" role="status" aria-live="polite">
              {response.message}
            </p>
          )}

          {error && !loading && (
            <p className="forgot-alert forgot-alert--error" role="alert" aria-live="assertive">
              {error}
            </p>
          )}

          <button className="forgot-button" type="submit" disabled={loading}>
            {loading ? 'Enviando…' : 'Enviar enlace de recuperación'}
          </button>
        </form>

        <div className="forgot-footer">
          <p className="forgot-footer-text">¿Recordaste tu contraseña?</p>
          <Link className="forgot-link" to="/login">
            Volver a iniciar sesión
          </Link>
        </div>
      </main>
    </div>
  )
}

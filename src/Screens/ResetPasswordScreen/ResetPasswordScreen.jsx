import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { resetPassword } from '../../services/authService'
import './ResetPasswordScreen.css'

export default function ResetPasswordScreen() {
  const { reset_token } = useParams()
  const navigate = useNavigate()

  const { formState, onChangeInput } = useForm({
    password: '',
  })

  const { loading, response, error, sendRequest } = useRequest()

  function handleSubmit(event) {
    event.preventDefault()

    sendRequest(() => {
      return resetPassword(reset_token, formState.password)
    })
  }

  useEffect(() => {
    if (!response?.ok) {
      return
    }

    const timeoutId = setTimeout(() => {
      navigate('/login')
    }, 3000)

    return () => clearTimeout(timeoutId)
  }, [response, navigate])

  const isCompleted = Boolean(response?.ok)

  return (
    <div className="reset-screen">
      <header className="reset-brand" aria-label="Slack">
        <svg
          className="reset-logo"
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
        <span className="reset-wordmark">slack</span>
      </header>

      <main className="reset-container">
        <div className="reset-heading">
          <h1 className="reset-title">Cambia tu contraseña</h1>
          <p className="reset-subtitle">
            Ingresa una{' '}
            <strong>nueva contraseña segura</strong> para tu cuenta.
          </p>
        </div>

        <form className="reset-form" onSubmit={handleSubmit}>
          <div className="reset-field">
            <label className="reset-label" htmlFor="password">
              Nueva contraseña
            </label>
            <input
              className="reset-input"
              type="password"
              id="password"
              name="password"
              placeholder="Mínimo 8 caracteres"
              autoComplete="new-password"
              required
              minLength={8}
              disabled={loading || isCompleted}
              value={formState.password}
              onChange={onChangeInput}
            />
          </div>

          {response && !loading && (
            <p className="reset-alert reset-alert--success" role="status" aria-live="polite">
              {response.message}. Redirigiendo al inicio de sesión en 3 segundos…
            </p>
          )}

          {error && !loading && (
            <p className="reset-alert reset-alert--error" role="alert" aria-live="assertive">
              {error}
            </p>
          )}

          <button className="reset-button" type="submit" disabled={loading || isCompleted}>
            {loading ? 'Actualizando…' : 'Cambiar contraseña'}
          </button>
        </form>

        <div className="reset-footer">
          {error && (
            <Link className="reset-link" to="/forgot-password">
              Solicitar un nuevo enlace de recuperación
            </Link>
          )}
          <Link className="reset-link" to="/login">
            Volver a iniciar sesión
          </Link>
        </div>
      </main>
    </div>
  )
}

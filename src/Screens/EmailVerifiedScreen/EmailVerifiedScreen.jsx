import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import useRequest from '../../hooks/useRequest'
import { verifyEmail } from '../../services/authService'
import './EmailVerifiedScreen.css'

export default function EmailVerifiedScreen() {
  const { verification_token } = useParams()
  const { loading, response, error, sendRequest } = useRequest()

  useEffect(() => {
    if (!verification_token) {
      return
    }

    sendRequest(() => {
      return verifyEmail(verification_token)
    })
  }, [verification_token, sendRequest])

  const isValidating = loading || (!response && !error)

  return (
    <div className="verify-screen">
      <header className="verify-brand" aria-label="Slack">
        <svg
          className="verify-logo"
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
        <span className="verify-wordmark">slack</span>
      </header>

      <main className="verify-container">
        {isValidating && (
          <div className="verify-status" role="status" aria-live="polite">
            <div className="verify-spinner" aria-hidden="true" />
            <h1 className="verify-title">Estamos validando tu cuenta</h1>
            <p className="verify-subtitle">
              Aguarda unos instantes mientras confirmamos tu dirección de correo electrónico.
            </p>
          </div>
        )}

        {response && !loading && (
          <div className="verify-card">
            <h1 className="verify-title">¡Cuenta validada!</h1>
            <p className="verify-alert verify-alert--success" role="status" aria-live="polite">
              {response.message}
            </p>
            <Link className="verify-button" to="/login">
              Iniciar sesión
            </Link>
          </div>
        )}

        {error && !loading && (
          <div className="verify-card">
            <h1 className="verify-title">No pudimos validar tu cuenta</h1>
            <p className="verify-alert verify-alert--error" role="alert" aria-live="assertive">
              {error}
            </p>
            <Link className="verify-button" to="/resend-verification-email">
              Reenviar correo de verificación
            </Link>
            <div className="verify-footer">
              <Link className="verify-link" to="/login">
                Volver a iniciar sesión
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

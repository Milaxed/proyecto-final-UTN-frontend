import { Link, useParams } from 'react-router'
import './WorkspaceScreen.css'

export default function WorkspaceScreen() {
    const { workspace_id } = useParams()

    return (
        <div className="workspace-screen">
            <header className="workspace-topbar">
                <div className="workspace-topbar-brand">
                    <span className="workspace-topbar-badge" aria-hidden="true">#</span>
                    <span className="workspace-topbar-title">Espacio de trabajo</span>
                </div>
                <Link className="workspace-back-link" to="/home">
                    ← Volver a mis espacios
                </Link>
            </header>

            <main className="workspace-content">
                <div className="workspace-card">
                    <h1 className="workspace-heading">Espacio de trabajo</h1>
                    <p className="workspace-id-label">
                        ID del espacio: <code>{workspace_id}</code>
                    </p>
                    <Link className="workspace-home-btn" to="/home">
                        Ir a Mis espacios de trabajo
                    </Link>
                </div>
            </main>
        </div>
    )
}

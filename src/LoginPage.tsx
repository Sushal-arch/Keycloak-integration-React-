import { useAuth } from "./hooks/useAuth";

export default function LoginPage() {
    const auth = useAuth();
     return (
    <div className="login-shell">
      <div className="login-card">
        <div className="brand-mark">
          <i></i>
          <i></i>
          <i></i>
        </div>
        <h1>IAM Workbench</h1>
        <p>Sign in to access the people operations dashboard.</p>
        <button
          className="login-button"
          onClick={auth.signIn}
          disabled={auth.status === 'Loading'}
        >
          {auth.status === 'Loading' ? 'Connecting…' : 'Sign in with Keycloak'}
        </button>
      </div>
    </div>
  )
}
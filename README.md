# IAM Workbench (Keycloak integration)

A Vite + React + TypeScript frontend workbench for role-gated employee management, authenticated and authorized using **Keycloak** via **OpenID Connect (OIDC)**.

## Architecture

This project separates **authentication/authorization (Keycloak)** from **business data (local mock fixtures)**:

- **Keycloak (OIDC)** handles:
  - User authentication (login/logout via hosted Keycloak login page)
  - Identity claims (`preferred_username`, `email`, `sub`, etc.)
  - Role-based authorization (Realm roles + Client roles)
- **Local mock data** handles:
  - Business fields not stored in Keycloak (`title`, `department`, `location`, `manager`, `salary`, `lifecycle`)

The logged-in user's identity always comes from the **ID token** issued by Keycloak, matched to a business record in `employeeBusinessData` by **email**.

## Project Structure

- `src/types/iam.ts` — Shared TypeScript types: `Role`, `AuthStatus`, `JwtClaims`, `LeaveRequest`, `AuditEvent`, etc.
- `src/auth/auth.ts` — OIDC configuration (`authority`, `client_id`, `redirect_uri`, `onSigninCallback`, etc.).
- `src/hooks/useAuth.ts` — Custom adapter hook wrapping `react-oidc-context`'s `useAuth()`. It reshapes the OIDC session into the app's `AuthStatus` + `JwtClaims` types and merges/lowercases **Realm roles** (`realm_access.roles`) and **Client roles** (`resource_access.IAM.roles`).
- `src/LoginPage.tsx` — Entry screen with the "Sign in with Keycloak" button that triggers `auth.signIn()`.
- `src/data/mockEmployees.ts` — Mock business fixtures (`employeeBusinessData`, `initialLeaveRequests`, `auditEvents`).
- `src/App.tsx` — Main dashboard UI, role-gated sections (`employee`, `manager`, `admin`), and session topbar with logout.
- `src/main.tsx` — Mounts `<AuthProvider {...oidcConfig}>` and `<App />`.
- `src/styles.css` — Styling system.

## Role-Based Access Control (RBAC)

The UI renders sections based on roles present in the **ID token**:

| Role | Token location | UI sections visible |
|---|---|---|
| `employee` | Realm role (`realm_access.roles`) | **My profile** (own only) |
| `manager` | Client role on `IAM` (`resource_access.IAM.roles`) | **Manager queue**, **Team directory** |
| `admin` | Client role on `IAM` (`resource_access.IAM.roles`) | **Admin view** ,  **All**  (compensation / JML table) |

Composite roles in Keycloak can be used so `ADMIN` automatically inherits `MANAGER` and/or `EMPLOYEE`.

## Keycloak Manual Configuration

Before running the app, configure Keycloak manually:

### 1. Realm & Client
- **Realm**: Your Realm
- **Client ID**: Your Client Id
- **Client authentication**: `OFF` (public SPA client)
- **Standard flow**: `ON`
- **Valid Redirect URIs**: `http://localhost:5173/*`
- **Valid post logout redirect URIs**: `http://localhost:5173/*`
- **Web Origins**: `http://localhost:5173`

### 2. Roles
- **Realm role**: `EMPLOYEE`
- **Client roles (on client `IAM`)**: `MANAGER`, `ADMIN`
- Optional: make `ADMIN` a **Composite Role** that includes `MANAGER` and `EMPLOYEE`.

### 3. Protocol Mappers (so roles appear in ID token)
By default Keycloak only puts roles in the access token. To expose them in the ID token read by `useAuth.ts`:

- Go to **Clients → `IAM` → Client scopes → `IAM-dedicated` → Mappers**
- Add a **User Realm Role** mapper:
  - Token Claim Name: `realm_access.roles`
  - Add to ID token: **ON**
  - Add to access token: **ON**
  - Multivalued: **ON**
- Ensure the **client roles** mapper (`resource_access.IAM.roles`) also has:
  - Add to ID token: **ON**

### 4. Test Users
Create users in Keycloak and assign roles (example):

| User | Email | Roles |
|---|---|---|
| `hello` | `hello@gmail.com` | Realm: `EMPLOYEE` |
| `sita-admin` | `sita@gmail.com` | Realm: `EMPLOYEE`, Client (`IAM`): `ADMIN` (composite with `MANAGER`) |

# Keycloak-integration-React-
# your-repo-name
# Keycloak-integration-React-

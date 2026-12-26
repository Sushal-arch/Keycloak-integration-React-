//This custom hooks is just to reshape the data from react-oidc-context to match the types defined in src/types/iam.ts
//if type was from thee xact same as react-oidc-context, we could just use that directly instead of reshaping it here.
import { useAuth as useOidcAuth } from "react-oidc-context";
import { useCallback, useMemo } from "react";
import type { AuthStatus, JwtClaims, Role } from "../types/iam";

export function useAuth() {
  const auth = useOidcAuth();

  const status: AuthStatus = auth.isLoading
    ? "Loading"
    : auth.error
    ? "Error"
    : auth.isAuthenticated
    ? "Authenticated"
    : "Unauthenticated";

  const claims: JwtClaims = useMemo(() => {
  const p = (auth.user?.profile ?? {}) as Record<string, unknown>;

  const realmAccess = p.realm_access as { roles?: string[] } | undefined;
  const resourceAccess = p.resource_access as Record<string, { roles?: string[] }> | undefined;

  const realmRoles = realmAccess?.roles ?? [];
  const clientRoles = resourceAccess?.["IAM"]?.roles ?? [];
  const tokenRoles = [...realmRoles, ...clientRoles];

  const roles = tokenRoles
    .map((r) => r.toLowerCase())
    .filter((r): r is Role =>
      r === "employee" || r === "manager" || r === "admin"
    );

  return {
    sub: (p.sub as string) ?? "",
    preferred_username: (p.preferred_username as string) ?? "",
    email: (p.email as string) ?? "",
    roles,
    iat: (p.iat as number) ?? 0,
    exp: (p.exp as number) ?? 0,
  };
}, [auth.user]);

  const expiry = auth.user?.expires_at ?? 0;

  const signIn = useCallback(() => void auth.signinRedirect(), [auth]);
  const silentRenew = useCallback(() => void auth.signinSilent(), [auth]);
  const clearSession = useCallback(() => void auth.removeUser(), [auth]);
  const signOut = useCallback(() => void auth.signoutRedirect(), [auth]);
  console.log('OIDC error:', auth.error?.message);
console.log('isAuthenticated:', auth.isAuthenticated);

  return useMemo(
    () => ({ status, claims, expiry, signIn, silentRenew, clearSession, signOut }),
    [status, claims, expiry, signIn, silentRenew, clearSession, signOut]
  );
}
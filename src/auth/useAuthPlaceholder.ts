// import { useCallback, useMemo, useState } from 'react'
// import type { AuthStatus, JwtClaims } from '../types/iam'

// const now = Math.floor(Date.now() / 1000)
// const mockClaims: JwtClaims = { sub: 'usr_01HZX7KJ8M', preferred_username: 'maya.chen', email: 'maya.chen@northstar.io', roles: ['employee'], iat: now - 3600, exp: now + 2700 }

// export function useAuthPlaceholder() {
//   const [status, setStatus] = useState<AuthStatus>('Authenticated (Mock)')
//   const [claims, setClaims] = useState<JwtClaims>(mockClaims)
//   const [expiry, setExpiry] = useState(mockClaims.exp)
//   const signIn = useCallback(() => { setStatus('Authenticated (Mock)'); setClaims(mockClaims); setExpiry(Math.floor(Date.now() / 1000) + 2700) }, [])
//   const silentRenew = useCallback(() => { setStatus('Authenticated (Mock)'); setExpiry(Math.floor(Date.now() / 1000) + 2700) }, [])
//   const clearSession = useCallback(() => { setStatus('Unauthenticated'); setClaims({ ...mockClaims, roles: [] }); setExpiry(0) }, [])
//   const signOut = useCallback(() => { setStatus('Unauthenticated'); setClaims({ ...mockClaims, roles: [] }); setExpiry(0) }, [])
//   return useMemo(() => ({ status, claims, expiry, signIn, silentRenew, clearSession, signOut }), [status, claims, expiry, signIn, silentRenew, clearSession, signOut])
// }

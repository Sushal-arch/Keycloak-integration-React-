import type { AuthProviderProps } from "react-oidc-context";

export const oidcConfig: AuthProviderProps = {
  authority: "http://localhost:8080/realms/Integration%20Realm",
  client_id: "IAM",
  redirect_uri: window.location.origin,
  post_logout_redirect_uri: window.location.origin,
  scope: "openid profile email",
  automaticSilentRenew: true,
  onSigninCallback: () => {
    window.history.replaceState({}, document.title, window.location.pathname); //replaceState(  newState,   newTitle,        newURL  )
  },
};

/*
1) scope: "openid profile email"
Tells the login provider what information you want about the user.

openid → "I want to authenticate this user" (required for OIDC)

profile → "give me their name, username, etc."

email → "give me their email address"

So: "Log the user in, and send me their basic profile and email." 


2) automaticSilentRenew: true
"Keep the user logged in automatically."
When their token is about to expire, the app quietly gets a new one in the background — no popup, no redirect, no interruption. The user stays signed in without noticing.

3) onSigninCallback: () => { ... }
"A function to run right after the user successfully logs in."
In your example it cleans the URL — removes the ?code=...&state=... leftovers from the login redirect so the address bar looks normal again.
*/
import {
  type UserProfile as Profile,
  User,
  UserManager,
  type UserManagerSettings,
  WebStorageStateStore,
  InMemoryWebStorage,
} from "oidc-client-ts";
import join from "lodash/fp/join";

import { mapUserProfile } from "./userProfile";
import { config } from "../../config";
import type { OAuthConfig } from "..";
import type { AccessToken } from "../tokenHandling/tokenSlice";
import type { UserProfile } from "./loginSlice";

const RETRY_SIGNIN_TIMEOUT_IN_MS = 30000;

const retrySigninSilent = (
  oauthConfig: OAuthConfig,
  userManager: UserManager
) => {
  userManager.signinSilent().catch((error: Error) => {
    if (error.message === "login_required") {
      oauthConfig.onSessionExpired();
    } else {
      setTimeout(
        () => retrySigninSilent(oauthConfig, userManager),
        RETRY_SIGNIN_TIMEOUT_IN_MS
      );
    }
  });
};

export type SessionRenewedResult = {
  accessToken: AccessToken;
  idToken: Profile;
  profile: UserProfile;
  locale: string;
};

export const adaptPublishedInfo = (result: User): SessionRenewedResult => ({
  accessToken: "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczozODE5M2FkZi1hYjUyLTQ0MWQtYTI0MC1jMjI3NWY1MDBkMzAiLCJhenAiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIG9wZW5pZCBkcml2ZXJzLnJlYWQgYWNjb3VudHMucmVhZCBpYW0udXNlci5yZWFkIG1hcC5yZWFkIGFjY291bnQtc2V0dGluZ3MucmVhZCBkcml2aW5nLXRpbWUucmVhZCBsaXZlbW9uaXRvci5yZWFkIHBob25lIG1hcmtldHBsYWNlLnJlYWQgdGFncy5yZWFkIHBsYXRmb3JtLm5vdGlmaWNhdGlvbnMud3JpdGUgZW1haWwgZ2VvZmVuY2UucmVhZCIsImlzcyI6Imh0dHBzOi8vYXV0aC5pYW0ucmlvLmNsb3VkIiwiZXhwIjoxNzQ5NjA5OTQyLCJpYXQiOjE3NDk2MDYzNDIsImp0aSI6IjkxMTBhNWJhLTUwNzItNDc5Yy1hZmU0LTA5NjNiZGFmNDJmYyIsImNsaWVudF9pZCI6IjYwNTBiZTI2LWE2OTQtNDQ5MS04YjRiLTM5MzNjMmZkOThkZSIsImFjY291bnQiOiJiMWNiZTlkZS1iZTgxLTRjNjctOWE4Zi1iZGNiYzc4MmFiNTAiLCJ0ZW5hbnQiOiJyaW8tYnJhemlsLnByb2QifQ.lxLokWuLgctr_rWsl5vJWJUYw5IFEN4e9ZzG7T4WH8EjQahAIfT1KMq4ZE73A9UoELKVAynWbXGflHSDcrIv5lMdMaxjUcWPJZOs91H-wBhSAiSm-ur85lDbG4iuXf1pCgIRmoguelDo7NQXbk2wzN_evqDleExVsyAzXxkTyWrH3lVC_UyuWX2a77Q_oLO69mr1nk4A33wDFlTU9_SYwXWmGciXYvUHVNPJzoUiEhPwUFTUibpYNl7hUXIa_GaDv8XHxSi3g2NGhYzA4SjHPaWs-1nFuCqdCoWm5vGGDO9QG_KsG1_VmfRk_DAPXmymsvEseRZWFU0ii-_8R8TL0cXEa7gDCulGjUZXabPTwent-bh5IeOjPYMi6WDo0NrC4XSj0yMOPnxPRh_r_-3xgVM-Foz5q7Jmywfgs8mbnWFnDqHBG0WnC27qiiOeuXD46jLl-D0bbseUnkfCjNqOgu1eozEXggfkkZFff5D-PbenDGXYPzPRWT1vxs9SIOkyOy_HFg47ghYnBRj0Bfgw44WSTtVK2TwB7_A6_dd5KfT3AR26JdwS6S1_4B7XHfUatQ5g5u7zhfGKphSqg_seOvcPYfPLgxXDbNGVF5tzurL80IzQMFZSbyK_n6PrBCcS38sOuxAsQzelZhIIEcYdpg_VeK6U1iz86HZWBOWx1Kg",
  idToken: result.profile,
  locale: result.profile?.locale ?? "pt-BR",
  profile: mapUserProfile(result.profile),
});

export const createUserManager = () => {
  const redirectUri = config.login.redirectUri;
  const silentRedirectUri = config.login.silentRedirectUri;

  const settings: UserManagerSettings = {
    authority: `${config.login.authority}`,
    client_id: `${config.login.clientId}`,
    loadUserInfo: false,
    redirect_uri: `${redirectUri}`,
    response_type: "code",
    scope: join(" ", config.login.oauthScope),
    silent_redirect_uri: `${silentRedirectUri || redirectUri}`,
    includeIdTokenInSilentRenew: false,
    automaticSilentRenew: true,
    monitorSession: true,
    staleStateAgeInSeconds: 600,
    userStore: new WebStorageStateStore({ store: new InMemoryWebStorage() }),
    filterProtocolClaims: false,
  };

  return new UserManager(settings);
};

export const configureUserManager = (
  oauthConfig: OAuthConfig,
  userManager: UserManager
) => {
  userManager.events.addUserLoaded((user) => {
    oauthConfig.onSessionRenewed(adaptPublishedInfo(user));
  });

  userManager.events.addUserUnloaded(() => {
    oauthConfig.onSessionExpired();
  });

  userManager.events.addSilentRenewError(() => {
    retrySigninSilent(oauthConfig, userManager);
  });

  userManager.events.addUserSignedOut(() => {
    oauthConfig.onSessionExpired();
  });

  return userManager;
};

export const configureMockUserManager = (
  oauthConfig: OAuthConfig
): UserManager => {
  const signinSilent = () => {
    const userSettings = {
      access_token: "valid-mocked-oauth-bogus-token",
      profile: {
        iss: "Issuer Identifier",
        aud: "Audience(s): client_id",
        exp: 10,
        iat: 5,
        account: "mockaccount",
        azp: "test-client",
        email: "alexis.barros@opah.com.br",
        family_name: "Client",
        given_name: undefined,
        name: undefined,
        sub: "prod-rio-users:ec6e5df5-b523-4428-bacd-48d04b90a234",
        locale: config.login.mockLocale,
        tenant: config.login.mockTenant,
      },
      id_token: "id_token",
      session_state: "session_state",
      refresh_token: "refresh_token",
      token_type: "token_type",
      scope: "scope",
      expires_at: 100000,
      state: "state",
    };

    const user = new User(userSettings);
    oauthConfig.onSessionRenewed(adaptPublishedInfo(user));
    return Promise.resolve(user);
  };

  const clearStaleState = () => {
    console.info("[configuration/login/oidc-session] Stale state cleared");
    return Promise.resolve();
  };

  return { signinSilent, clearStaleState } as UserManager;
};

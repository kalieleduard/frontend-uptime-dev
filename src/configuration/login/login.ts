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
  accessToken: "" +
      "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczpmMzFjNjc2NS1iMjgzLTQxYjUtYWEwNi02ZWU4NTM0NWNiYzUiLCJhenAiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIG9wZW5pZCBkcml2ZXJzLnJlYWQgYWNjb3VudHMucmVhZCBpYW0udXNlci5yZWFkIG1hcC5yZWFkIGFjY291bnQtc2V0dGluZ3MucmVhZCBkcml2aW5nLXRpbWUucmVhZCBsaXZlbW9uaXRvci5yZWFkIHBob25lIG1hcmtldHBsYWNlLnJlYWQgdGFncy5yZWFkIHBsYXRmb3JtLm5vdGlmaWNhdGlvbnMud3JpdGUgZW1haWwgZ2VvZmVuY2UucmVhZCIsImlzcyI6Imh0dHBzOi8vYXV0aC5pYW0ucmlvLmNsb3VkIiwiZXhwIjoxNzQ5NzY1NzE3LCJpYXQiOjE3NDk3NjIxMTcsImp0aSI6ImMyNzI4MzljLTM3MzAtNDk3MC04ZmY4LThiOGVmNDNhMzc0YSIsImNsaWVudF9pZCI6IjYwNTBiZTI2LWE2OTQtNDQ5MS04YjRiLTM5MzNjMmZkOThkZSIsImFjY291bnQiOiJlY2YxNzFiMy1mMmVmLTQ4YTQtOGE3MS04M2E1NWQwM2VjM2YiLCJ0ZW5hbnQiOiJyaW8tYnJhemlsLnByb2QifQ.me9oCRAfvf16IgpCy_2960xJaEHxkvuiZe19CbNExxmbRuYja2SvEfxvGtMaoGBvYWvYXqYrZ21C6ETcosgW-PjW9Rut4AvvrrTkj1JzVe-K-hBYwn_iEA0zxq2_etMuXccCnhV8W3uPFFTJwGuL0G6QT2wQDAWCa9cV6x_LqVbZID6ZWiFwcYw5LspG4p6HX-RtI_2asnorZmXSn1CUR2aAbWeVbgvrjwt6D7X2GDxto6TnzAPWms--rAvW0tjGtN_x6HIePuZfjATb7px-f23EUx3SrhB2W7tdUa8xZIEBhmY586EnIAIrx96j-uv8dU4wMeQmSYh7MD-pPctVLlP9N7VVs2muIO198lXfkQTT8SDKW8_Rx0cT64h_-G69DEYoWXGazzeVnjAktEi9qgAWymxAyJDTfIF0waPEd_h66pINVSkw-ZcAzebuVe731jeYHvkQM91cMRKUFCs1bTOM7XwON0fyoZFT5At6GrtPmEVVp9tXW0Rizd00Pyv6DluRl5Cp5dPvhDmWAs9s1CL96czWFj2gR3ZPVRcZd0ksNGuj0e9Rrw-fnIWzjP5yX4CsgXhOUoUroCbmopq7BiFvHUZjDs5aEEhdLj_0IAgPVSwaj15xMvzBxHqAbdkFf_j3KtC_1ed3JkB1YYt3snlh7BAvpz3JqH4r3nXoBeY",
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

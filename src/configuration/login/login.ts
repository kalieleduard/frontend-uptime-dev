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
  accessToken: 'eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczozODE5M2FkZi1hYjUyLTQ0MWQtYTI0MC1jMjI3NWY1MDBkMzAiLCJhenAiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIG9wZW5pZCBkcml2ZXJzLnJlYWQgYWNjb3VudHMucmVhZCBpYW0udXNlci5yZWFkIG1hcC5yZWFkIGFjY291bnQtc2V0dGluZ3MucmVhZCBkcml2aW5nLXRpbWUucmVhZCBsaXZlbW9uaXRvci5yZWFkIHBob25lIG1hcmtldHBsYWNlLnJlYWQgdGFncy5yZWFkIHBsYXRmb3JtLm5vdGlmaWNhdGlvbnMud3JpdGUgZW1haWwgZ2VvZmVuY2UucmVhZCIsImlzcyI6Imh0dHBzOi8vYXV0aC5pYW0ucmlvLmNsb3VkIiwiZXhwIjoxNzM4ODY5NTQxLCJpYXQiOjE3Mzg4NjU5NDEsImp0aSI6IjM4Yzk1OTA3LTRkYjktNDgzMS05NWM0LWIzMDg1ZjdkODlmMCIsImNsaWVudF9pZCI6IjYwNTBiZTI2LWE2OTQtNDQ5MS04YjRiLTM5MzNjMmZkOThkZSIsImFjY291bnQiOiJiMWNiZTlkZS1iZTgxLTRjNjctOWE4Zi1iZGNiYzc4MmFiNTAiLCJ0ZW5hbnQiOiJyaW8tYnJhemlsLnByb2QifQ.Di4qBFH5hEB0PLuivyuM3cAUZX_TVnGBdo3RXz3p05Cks9uOWEejzf_O26ysUXDc9d177pSfY9gb4bHMidUqaFj1w4dIVGmAQIIcu3YOb4QVaSEnDRfDHYcXRWwlT8vqrT7-sYE67WEHl2a8CwruKfThCRfkFpMu3DoFtTcksR1j8aCIk8b9qyjOp7bxtsgp1S-OR8q40gC6_G8a0XSwyZ0UKoaFkGMpB6VsBWs0lZAYnea_ucW5I-nvrZIyDilW08bdmH8d8sAVT_bJ2ytbE8aEDBtsrIuOrrpq1uzSKklE3pwcADpnBxPih2t5Vce2vu3dTBb0T2OzXUxkD028VmpUCtdzgLs-5Zxa4SzJCXsN7SETWoGdpeFvxlp271L5w2AH4OqoGQHp4kxYj95VUtueRSooXOgoIfGLkf_Hc5o2mqNAuGmhI3env9FfZ2LnaEByKlcvf7swZerUiVlVzfiFR04Jg6fxrwdPbibQvgstlghRf1IBnseoK0kAiMmp4yCoYG9RmgqF8dxwsZyD_AfcfbAGFzZIEP7UKAPimRVsgm4Aox8AuFapwc-pE3XR4jAyjkKRUm7DZcvSKrLSF1GdpO1BCZEL6U8G86aylCq4p7Ovzg-K4jJ_cNIr16Muu8AyeMewyXxzYFnk8Ykz_UMKJCG6-nA6CVdN0gxKyx8 ',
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

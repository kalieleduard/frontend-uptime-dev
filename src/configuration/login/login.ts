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
  // result.access_token,
  accessToken:
    "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczpiOWRlMjQ3ZS1iOTM1LTQwN2YtODIyZi03ODNmNDRiMDlhYzYiLCJhenAiOiI5MjRkNDk5ZS01M2E1LTQyYmQtOTBhNy03NDY0YjBlYWQxMWYiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIHVzZXItbWFuYWdlbWVudC5yZWFkIGZlYXR1cmV2b3Rpbmcud3JpdGUgb3BlbmlkIGRyaXZlcnMucmVhZCBwb2lzLnJlYWQgcHJvZmlsZSBtYXAucmVhZCBkcml2aW5nLXRpbWUucmVhZCBmbGVldGFkbWluLnJlYWQgbGl2ZW1vbml0b3IucmVhZCBwaG9uZSBtYXJrZXRwbGFjZS5yZWFkIHRhZ3MucmVhZCBlbWFpbCBnZW9mZW5jZS5yZWFkIiwiaXNzIjoiaHR0cHM6Ly9hdXRoLmlhbS5yaW8uY2xvdWQiLCJleHAiOjE3MzQ1MjcxNDksImlhdCI6MTczNDUyMzU0OSwianRpIjoiODUyZTUxNzctYjAwMS00M2QyLWFlYWUtNTJjNjliMjY4NzQyIiwiY2xpZW50X2lkIjoiOTI0ZDQ5OWUtNTNhNS00MmJkLTkwYTctNzQ2NGIwZWFkMTFmIiwiYWNjb3VudCI6IjQwY2NiMzVmLWYyYmItNGU1MC1iMTIxLTZmN2IzNjZiOTQwOCIsInRlbmFudCI6InJpby1icmF6aWwucHJvZCJ9.MaL1NoPQQF43zkoXPh8-6-V5lLUKXTZ4_eymnY8zod-C48hq5ViNQ7JujrOA6m1JOiljix9mycfQX0m31MlkP_FRrYVrc16A-EiuMC70mMDFhYJNnxHNSNrwvELNK1URkxLC0KDfSYdRLwr47mMIRD2ziFmkj1lyIt0cYudqij6oBoHjhsuYGuZsxkXELJH9Nfw99SlGIJrovxwE3cuO0WaHMjjP9F7u2IoSTV36_KOLZixKz67UR4mIZ1Luj55imyvS_iHDvteZl3k8P2GfgdedN9iFRy_lNxYimYZrFffSrzftWevH0PyVQ_V6ecwb8AdDbAwi9SmQ51itT7ylu0g-06OUy54DxS9vMPI-AmiqcTRbehhtCXezpv0cIqhEIvr2vWGMfV5pSniSbn-Dr3iriSMSIUTTHNZ36uQ3_MB6OkyZO2sU92U3jMqfv6J4Mhqymh97ZlEhTc5osTzASjVXKJSlnLptR0sJhsbpXoFfTPS9X1n3C_92LgmMVUKfJY5ZV_OKTaD4fBm5m4b1WboGwS9g39LTDBOTniGDnyg7kLg1qSFPf-HvG0VK1Ex-n6cH-9offT-tZsm5DoaVnED0qs93gPpyimsxOEgCY0pHWqdrqGohyO7-k3e0lroQWFhRvka7OUg6ukiCR9i9Aqo0kq85_k1CbIQ-SbgeE7I",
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
        email: "test@example.com",
        family_name: "Client",
        given_name: "Test",
        name: "Test Client",
        sub: "prod-rio-users:mock-user",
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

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
  accessToken:
    "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczpkNjI0MzAwMC1jNWY2LTRmMWEtYjIxOC0yMDk1MjUyZmFmZjEiLCJhenAiOiI3YThmYzkyOC1iNzJhLTRiY2QtYjZmOC1jNTJiYzIwMWFhODQiLCJzY29wZSI6InBob25lIHBsYXRmb3JtLm5vdGlmaWNhdGlvbnMucmVhZCBvcGVuaWQgcHJvZmlsZSBwbGF0Zm9ybS5ub3RpZmljYXRpb25zLndyaXRlIGVtYWlsIiwiaXNzIjoiaHR0cHM6Ly9hdXRoLmlhbS5yaW8uY2xvdWQiLCJleHAiOjE3MzQzNjUzODYsImlhdCI6MTczNDM2MTc4NiwianRpIjoiZTI1NjEyMTUtMDRiMi00YTkxLWExZTEtMTBmMTQ4MmUxNDMyIiwiY2xpZW50X2lkIjoiN2E4ZmM5MjgtYjcyYS00YmNkLWI2ZjgtYzUyYmMyMDFhYTg0IiwiYWNjb3VudCI6ImVkY2EwOGFiLTg5NzktNDQxZi04YjE2LTE2NjgyZTE4ODAxOSIsInRlbmFudCI6InJpby1icmF6aWwudGVzdCJ9.Yq0nqAwHg-1ArjKbYpycdhloGfHgBVrn3yv_S3JJ3D6k_ghV3EJZvQgjOUDYwqS3-rvtYIVpLlq6t0gJkxvAKIO0SPaT-x8f5IJruSac1BGpYmFWtRiKfC10ieLCT6Ijf1LgjECu42caSR1rPQ2AUYbL9ezgkhOV4NpUtJlisxrQkFbHOoZ_NOr2o0xjaxfL9Y2nrSo70u6D3qcpyGNpScjfllf8sFpqaUTLkWqgkOePjeF0JCeqEKLOtjv9xFCsF4Nqu6wFeyB7kekqJQeKsYEFADU_fINAd1vBjXUNLBnjNIA835shFr3la7DAwx5gzM7U2rTBC46If5WB5Vn9CFhM2Mnh1Sdr_Rx40gKg3yNjpu96N4rFKM8B9g3uxiwIEnicOZZ5z1Jo-E3RFOztXyemLIByDBbizpHtv09vlrAXUmput4CKD-clT2UemDUe-gaxQ-09h4rIf955kjZoibATyTXgCDZQ33VcpQORJf8DRyRn3Uxg6KcZJ6TlaSof8OKEQRohrHnhtk88VaZF6ZXhE2Yov86yUVFPp5qtdSi1S3yiGrNGI9wFu8cO97Qy0c02S7mp87uTAVP-AlufCIcw2iFNeCm2YLdkoSnkfoxzqT1kwcLsi55I7bBgwzTqyrJEF6kau89olHFp_ztBMNeW8oj3Wqw2LeHwvUTSGRU",
  idToken: result.profile,
  locale: result.profile?.locale ?? "en-GB",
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

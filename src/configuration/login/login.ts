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
    "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczpiOWRlMjQ3ZS1iOTM1LTQwN2YtODIyZi03ODNmNDRiMDlhYzYiLCJhenAiOiI5MjRkNDk5ZS01M2E1LTQyYmQtOTBhNy03NDY0YjBlYWQxMWYiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIHVzZXItbWFuYWdlbWVudC5yZWFkIGZlYXR1cmV2b3Rpbmcud3JpdGUgb3BlbmlkIGRyaXZlcnMucmVhZCBwb2lzLnJlYWQgcHJvZmlsZSBtYXAucmVhZCBkcml2aW5nLXRpbWUucmVhZCBmbGVldGFkbWluLnJlYWQgbGl2ZW1vbml0b3IucmVhZCBwaG9uZSBtYXJrZXRwbGFjZS5yZWFkIHRhZ3MucmVhZCBlbWFpbCBnZW9mZW5jZS5yZWFkIiwiaXNzIjoiaHR0cHM6Ly9hdXRoLmlhbS5yaW8uY2xvdWQiLCJleHAiOjE3MzQ0NzU4NDIsImlhdCI6MTczNDQ3MjI0MiwianRpIjoiOTc2MGJhNGQtNjA1ZC00Mzg4LWEzNzMtOGQyOWRhZGY5MTU1IiwiY2xpZW50X2lkIjoiOTI0ZDQ5OWUtNTNhNS00MmJkLTkwYTctNzQ2NGIwZWFkMTFmIiwiYWNjb3VudCI6IjQwY2NiMzVmLWYyYmItNGU1MC1iMTIxLTZmN2IzNjZiOTQwOCIsInRlbmFudCI6InJpby1icmF6aWwucHJvZCJ9.EFfU4STPTDWCNJ8nOC6UlLPfUuupHox3P_hmO6xsi_6XL-ZHmMP0y4AdbnBoehpMzgC0F-YqEyIJEq-bzO4Y48DINyQvsB6-b4yOhoS4piNYx_it0HApjd0TSQ0y_AlO03bJj7DTS7E_GmlIbNWIAmybdm3JyhAVscparz0AoSsiGGyCzIpvY0nh4LALA33PY26HzRyTfAjjOGCe1BSWmmc_-QFssofw0SeWMRPvw8a-ZVqUtTAYhNivnrUw31GU4HnNfgJ9RIpFPe2OBkPYBqpKuLieEVDQOrR0ozFLfLdZioWJcllvABhLAYgJYCI4uQUXMNwJ954NoiuyKOupb1ion_uG7dW6GV9P6SiC13lZSYW59ltxkHbVG4IWqzXuyMSmzwipoIu_TDDjRuTf1Vm28YT_PAh4PLJGczz34TJ446_NnZ3SnpwDcE83c-b3UHg2pFe-HUefeG8XKS3Jo91MBoRH_3866qNnro3Gkko_BQyz3_coaMmFy35yklBPWqy6guY9y2nTFrY0S8xCXIMhSete2FBVoh_b8z6naByrP5Y4-WM3eyDn8dPC-lNKEoyjAisReCA5nzIWx5z_KF-ugDMdQC-xNfY89uh_mnSNY1kZCSl48AvmB-tvi1_AmIFc_CD--9vs8S7QVvX3TN8LZY679tiKgyfqpJq40jQ",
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

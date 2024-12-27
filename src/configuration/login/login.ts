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
    "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczpiOWRlMjQ3ZS1iOTM1LTQwN2YtODIyZi03ODNmNDRiMDlhYzYiLCJhenAiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIG9wZW5pZCBkcml2ZXJzLnJlYWQgaWFtLnVzZXIucmVhZCBhY2NvdW50cy5yZWFkIG1hcC5yZWFkIGFjY291bnQtc2V0dGluZ3MucmVhZCBwaG9uZSBkcml2aW5nLXRpbWUucmVhZCBsaXZlbW9uaXRvci5yZWFkIG1hcmtldHBsYWNlLnJlYWQgdGFncy5yZWFkIGVtYWlsIGdlb2ZlbmNlLnJlYWQiLCJpc3MiOiJodHRwczovL2F1dGguaWFtLnJpby5jbG91ZCIsImV4cCI6MTczNTMwOTMxMSwiaWF0IjoxNzM1MzA1NzExLCJqdGkiOiI1MTU0YTEwYi1lNGNlLTRmYTYtOWU4MC1iMjcyYzc2ZjNiYTEiLCJjbGllbnRfaWQiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJhY2NvdW50IjoiNDBjY2IzNWYtZjJiYi00ZTUwLWIxMjEtNmY3YjM2NmI5NDA4IiwidGVuYW50IjoicmlvLWJyYXppbC5wcm9kIn0.dQDXW6rf5F_AFjnyWp4c5-9jQYg9kX7DiiLV8zyBTFf_-WvzFfgsgC_K0vYkha3MBxAtepocz-SC3NMO3gyWL2Dvz_3dl2eKkDFrZt_r5zppVpHfaADirdee4EgQYl_l2LrIRTATiVzi-roicrdkzE9LrMjhxovXzx4ajCUsbMBnsyFrfO_Zca8nXqHbWr6KAOgmtDJCTiI-72DgBnvCmEALjSI5paKNWBg-IcmRPsJ0se5WhZPqH2Rf_0rvBOsUNf-jfN3lo-B0gequd3AiO6JltJuho-wI5_PB8bNw195XD8sTxsHWWyvfRy-7K5vHWC3hb8bGu7YDeZ3StQN2pZSucuGQUFZBjULjsT44c4rT7oCRHKvXduRUMtCCx1C-M_Z_BmUiCGaIqs5Ha-N_xxeU76DqOhbfiiTsPpOaipp3QKhhShmDYCf1CXZLzGBl0sUCyUymIIYPFcxDpFBKA4mpeun38omEw8mWULahaoyOrg9Ij_Uc6F-BgaftMKtpLT9CBukhOQHhV0tL4-qrgkA2N7koRH2EwvXuPMUQvmjZ8YhFvgUehne5bEtLkpZDc6qX9s8hIw9D4LuMMV7O4yQSu75iUbtCQDvV3qV9VDv8mnP0P77gqnFJsyCq7zEK8ecIa0buNHFwE2oaadD0z8sy_eHY1Mjgjaf53n7zP5A",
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

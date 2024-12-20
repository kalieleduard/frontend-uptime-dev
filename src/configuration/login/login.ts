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
    "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczpiOWRlMjQ3ZS1iOTM1LTQwN2YtODIyZi03ODNmNDRiMDlhYzYiLCJhenAiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIG9wZW5pZCBkcml2ZXJzLnJlYWQgaWFtLnVzZXIucmVhZCBhY2NvdW50cy5yZWFkIG1hcC5yZWFkIGFjY291bnQtc2V0dGluZ3MucmVhZCBwaG9uZSBkcml2aW5nLXRpbWUucmVhZCBsaXZlbW9uaXRvci5yZWFkIG1hcmtldHBsYWNlLnJlYWQgdGFncy5yZWFkIGVtYWlsIGdlb2ZlbmNlLnJlYWQiLCJpc3MiOiJodHRwczovL2F1dGguaWFtLnJpby5jbG91ZCIsImV4cCI6MTczNDY1NjM0MiwiaWF0IjoxNzM0NjUyNzQyLCJqdGkiOiJiYWIyMWZiMS1iZDY0LTQyMTgtYWNhMS0zZjQ4Y2NkZjFjY2YiLCJjbGllbnRfaWQiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJhY2NvdW50IjoiNDBjY2IzNWYtZjJiYi00ZTUwLWIxMjEtNmY3YjM2NmI5NDA4IiwidGVuYW50IjoicmlvLWJyYXppbC5wcm9kIn0.nb5U_FYNUZYLLx_yiB5Yd4E6pGn_5XFqyAUj-ojXca0K3dvYI_RP95jDDQbF2MGwFJIyKBoi4gwBNUYHi8B8j6b2RwslKzJUMQ3IFYUuHC_o_A59m0asxCNAcMF4iXPBXUcvM_wQdcdqyq-HhkO5POkxXKBkkJrn1xnf3RpCmT1ZbkwvTeq7cQP9Qe-8zhhSDKGqZ0YBiqCnQB5LUQgYoONPcWvBZMoLxwxmI4Z15n_2103n3JTTy_flgePgAaVRawZZlbpgYS8iNg4v4uzK5AOXefpepVvgLs9ksu3WpmHSLY34Dj3cb4Ot1Z2RT5M1haBJvDfQGC0of6rpJaqQD5jFvtY6YR7W_jSEp7AICiiCBiE4ZKQUCDfXrwJJ5y9ccZ8JZvd9d5J9GgaCu-G8-unXZABTq-87uPCRH9S1Ss0KC5z4RT5mxTqxFvg8YjJPmQcyokBrrHYA3GZkGqsXo6RiHwKEW68LJYltrH34TkyTes7KGFoevMN7zV-RhCPmDWaDYN6c-e8V9WzLykuFRTPRRsLwGuLgKjY-QIp3QaI0hNzoSRjvnxsw6CEhQcW0Dh89cj3Re0PH-fWUvLZT542FL67ip0liJx4FvFToKKpoBL3UO1yDFiP9A-meyxZ8DOSfKQOhk6ZLb6EnetMY8rbnWuCg5mK4blU1cuM16G4",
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

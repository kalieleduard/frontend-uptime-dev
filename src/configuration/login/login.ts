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
  accessToken: result.access_token,
  // accessToken:
  //   "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczpiOWRlMjQ3ZS1iOTM1LTQwN2YtODIyZi03ODNmNDRiMDlhYzYiLCJhenAiOiIxODFkNmRkMy1mMWI1LTRiN2QtOTZmNi02N2QzYWIxYzczMGYiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgcGFydG5lci1jb25uZWN0aW9uLndyaXRlIHBob25lIG1hcmtldHBsYWNlLnJlYWQgb3BlbmlkIHByb2ZpbGUgbWFya2V0cGxhY2Uud3JpdGUgcGFydG5lci1jb25uZWN0aW9uLnJlYWQgaWFtLnVzZXIucmVhZCB0YWdzLnJlYWQgZW1haWwiLCJpc3MiOiJodHRwczovL2F1dGguaWFtLnJpby5jbG91ZCIsImV4cCI6MTczNDU0NjUwNiwiaWF0IjoxNzM0NTQyOTA2LCJqdGkiOiI3MjMzZmNlZi0zOTg4LTQ4MDUtYTU3ZS0xYTBjNjhkN2E3NGQiLCJjbGllbnRfaWQiOiIxODFkNmRkMy1mMWI1LTRiN2QtOTZmNi02N2QzYWIxYzczMGYiLCJhY2NvdW50IjoiNDBjY2IzNWYtZjJiYi00ZTUwLWIxMjEtNmY3YjM2NmI5NDA4IiwidGVuYW50IjoicmlvLWJyYXppbC5wcm9kIn0.WRq0LJSehFw_F3GdAGE6tP_SkrwoxCkf51T2vgDMc0P2fQ4Ay2IdocTGRYU5bmNrKKQZwnEUBdoFjYgPqLp6yGIQCa9tptXwHAc-dNwQBnts7HsQ_7kmqXy6XiacxGnYJaEaSLUfR18Xs0cpsyC0jvUsRZ_k_y0rqeXh2E3Gxu2opXGEBN6K1n-sKDB9_3CrA8JP3-zVxYUbBZxmUqoF0EmsxyRmJvLQMEnVC65nLS6umzYZaSrHDqL859SLJ5Ds-MEyXvLvHgyFUW3xZdLGH2cN5m56ch87DraHtxWiQo5bIGjNdg5-gU9UD0p1mxdWDZMcG9haiIU7yUXzwPTnADRIQQmc8GNlQbl8QgIlbdF43Kdfo5fwKTFjyKx9UlQK-n7CZmp6ZNxPjCaiHBA3-cDL7DNpwBlb4q8ndKsCzqSgaha4gYURUaNif_shwFtc_I3hxmhB3tsd75I-OjyMxEb6qI0TLQWhr3Bmv_4G6vgocmg7iq_W531UpTgpZLQ2TSm-FMGdeYCw3AYMmNJxS8uGIYXS_nAC7pGBRO3FUPdCuTamB4CybArOsQFUJ96vqMGtcnnsfSMfCd5eSRhUuN3pphlB87RFqpqNu051HfuUDMNvEMOIj1ySQ9fF5vjXlFoKZdIgkT0b9QjczxZ2A611eUVOiyCEg87YhbEg6Fs",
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

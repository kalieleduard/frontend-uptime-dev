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
    "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczpiOWRlMjQ3ZS1iOTM1LTQwN2YtODIyZi03ODNmNDRiMDlhYzYiLCJhenAiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIG9wZW5pZCBkcml2ZXJzLnJlYWQgaWFtLnVzZXIucmVhZCBhY2NvdW50cy5yZWFkIG1hcC5yZWFkIGFjY291bnQtc2V0dGluZ3MucmVhZCBwaG9uZSBkcml2aW5nLXRpbWUucmVhZCBsaXZlbW9uaXRvci5yZWFkIG1hcmtldHBsYWNlLnJlYWQgdGFncy5yZWFkIGVtYWlsIGdlb2ZlbmNlLnJlYWQiLCJpc3MiOiJodHRwczovL2F1dGguaWFtLnJpby5jbG91ZCIsImV4cCI6MTczNTkwOTYwMywiaWF0IjoxNzM1OTA2MDAzLCJqdGkiOiIyZTAwYmZmMS1kNzMzLTQ3OTItYmQ0Ny1lZDAzMWVmYjY0MTAiLCJjbGllbnRfaWQiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJhY2NvdW50IjoiNDBjY2IzNWYtZjJiYi00ZTUwLWIxMjEtNmY3YjM2NmI5NDA4IiwidGVuYW50IjoicmlvLWJyYXppbC5wcm9kIn0.c11bV_ExRZhE1JZxTCysxZBofBfKK_3ki9jyVpTsAwjtgdI-CaHHulatrHFMRNuPwmXxod-MX3iIPYaaJsrODKnlErXUtHQHMSKDDV2LiQQyuasjJi7zfMDsF2hLsWdTBR2yBTU7CFsMtRL-4Gn9xObefDYlA01mIWHY1CmT3qYXKiivcQK0Y7LEmfHgtRzidQDoOdV44mdOlg3bEjnoHnhNgXipxFAbOvyMuVV-iqP6WNYAhNNErUP1l9IoeCM-Ohx-nm-eXZyUfRM2LhjfVVLa3-ldD_3Uww2E3uI3QELnBIT5VCtDmyLqFo1Lm7VgyBKHtTRkG_0Uxzd7OrFfqJq4IKDX2eu-ciOTBTPakHDE2lKd2Hw8e1lgqS6LuKCXxIxQDIrcKi9Gh-iU4nSXrL2xQHMq9AwJnCBi53244vFN-J3a31bvTxKLtfBLFVCageCrxfQ_iWHcjbNlGaGr7qNXWax-aB4Z55OBJcHwosDrK0KEg0ham-RTBYrsOLD0j2eNfQtskVEZOEURn9yiZ2uIH_kpCB-iVjgPxzsohNBmRjv6ehgUQ3mk6PBrzjeNF5SEI_je3wV1nCYPq3TCb6QkZ0MJhXpFNWLXtUjfy40SnhBQH-c8EjRLZ9ZWoW3GSyAIivL8lbVUuVO3VCgQEMxPxaJ3vq2FPjyf7tYqOl0",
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
        name: "Isis Moreira",
        sub: "prod-rio-users:d6243000-c5f6-4f1a-b218-2095252faff1",
        // name: "Alexis de Barros",
        // sub: "prod-rio-users:ec6e5df5-b523-4428-bacd-48d04b90a234",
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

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
    "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczpkNjI0MzAwMC1jNWY2LTRmMWEtYjIxOC0yMDk1MjUyZmFmZjEiLCJhenAiOiIzYzMyM2NhMy02NTI0LTRjZDMtOWYzYy1kYjdjY2UzMjk1M2IiLCJzY29wZSI6Im9wZW5pZCBwcm9maWxlIG1lbnUucmVhZCIsImlzcyI6Imh0dHBzOi8vYXV0aC5pYW0ucmlvLmNsb3VkIiwiZXhwIjoxNzM1MDQzMTczLCJpYXQiOjE3MzUwMzk1NzMsImp0aSI6IjU2YzAxOTk0LWVjNjYtNDJmMS1iZWI3LTE2ODJkMzU0MGIxZSIsImNsaWVudF9pZCI6IjNjMzIzY2EzLTY1MjQtNGNkMy05ZjNjLWRiN2NjZTMyOTUzYiIsImFjY291bnQiOiJlZGNhMDhhYi04OTc5LTQ0MWYtOGIxNi0xNjY4MmUxODgwMTkiLCJ0ZW5hbnQiOiJyaW8tYnJhemlsLnRlc3QifQ.2x09k-dm5qWiHU5fqrYjk2WjiauckPoaObwBGLcHe2GtheooiIEvXuehmBiyv_96cN59ziH7I0eHTRWcekiMsyBuaNjSj5mTLPklRzFf6r-WcOs5_OnKcN_a9JN4cBS7Jge01NywGYgkSEPZeZ7rYcWnMGRC7w33iO13Sr_TyvJkpjqNI5GHyGtk3-NKZ0eX-GAm9uJb53Z0AvBkY30jC8aE7SBOpMYIf1-DiuDQNvXpeDr_Jk358hlopyO8jc2Dx3qMbK3y_WUiNaO349DlG-mPtUBrMNA77VndPz3K60DXWMHCY7wKyqnYwGcxYa0-j-OGtXfJqRWBoOTKzLIcVBnZkOE6oyDNVxEIOHj2rKA2uf8-Ck6Zy1rs2bPSL3-8rYrVfbnNyl6C4sab_LnczvD7ySfyHf0-rwrraX37Rv37aXYu7xWsfidCCTB0URmcvR1J7OFUfdbYFpsrbI3okx2RzNm6MaT6NLvGzA7LeD11KCGgNb6bxG76fR1Oz9F3ZlUUjaJHcljUET8lk9sZZcxE8RwH7Wp8LxcgjBm-BWTStBAShe8CAoC_fupZ3us0R6E7zDPIDeClbsElvvKWGOEP2XKvOgTArDFVtBDxYNSVZ7bh5DbA02_CQ7amDybHwV5pZlwi5BPe9tJGE73Nk8oefANIfzz6qtV77na8p8g",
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

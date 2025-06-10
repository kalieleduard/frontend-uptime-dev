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
  accessToken: "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczozODE5M2FkZi1hYjUyLTQ0MWQtYTI0MC1jMjI3NWY1MDBkMzAiLCJhenAiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIG9wZW5pZCBkcml2ZXJzLnJlYWQgYWNjb3VudHMucmVhZCBpYW0udXNlci5yZWFkIG1hcC5yZWFkIGFjY291bnQtc2V0dGluZ3MucmVhZCBkcml2aW5nLXRpbWUucmVhZCBsaXZlbW9uaXRvci5yZWFkIHBob25lIG1hcmtldHBsYWNlLnJlYWQgdGFncy5yZWFkIHBsYXRmb3JtLm5vdGlmaWNhdGlvbnMud3JpdGUgZW1haWwgZ2VvZmVuY2UucmVhZCIsImlzcyI6Imh0dHBzOi8vYXV0aC5pYW0ucmlvLmNsb3VkIiwiZXhwIjoxNzQ5NjAzMDM4LCJpYXQiOjE3NDk1OTk0MzgsImp0aSI6Ijc0NWM2ODYwLTc4ZTEtNGUwZS05NWY1LWE4OGJkMzU5ZTMzMyIsImNsaWVudF9pZCI6IjYwNTBiZTI2LWE2OTQtNDQ5MS04YjRiLTM5MzNjMmZkOThkZSIsImFjY291bnQiOiJiMWNiZTlkZS1iZTgxLTRjNjctOWE4Zi1iZGNiYzc4MmFiNTAiLCJ0ZW5hbnQiOiJyaW8tYnJhemlsLnByb2QifQ.z80LtEHGcETOL99EwwSJaIkvCBYj-5sfB8CtuH3RUj0L62LGwWE5ZYXomYh5BK_XLJKAR1_DQn6OkpiU4ih52rUt7W_lrfHEc4NjVh9EXolxCcM7ZYZcwP7ZSchBWtUUqXpjFRheXQRS936FcErqfhbykpEnrR1U2beQjMvYfKqrcAzbcoqIUlZ3uFMDwOgvVryXPoF7e9MOX9b-DhO-svttMl2FmvTZ67GgepeCB7wjedcYi4P-ttBs8cEzkX3rrUMyEB8bw2qbiM5jMmq9PBwn47zyivrVxxQhdIozF9cpJP-7aP6sZCIXu3_MQlzv1q1xuTT7WD6fa_8tmW56jnI9OA2lMMY7P6WtyXSL7XkmDxb7WIYGCiNezmKR_-L3nyxWLU6U2O0_jTQ6kEpG_gYTAMA8hijcxAkPJE2nx90bQDTPvbis-NUVYn09dNFhKUZiCDe4dxOnQDHuBGVc47PxtAOUIVj5XY5_kEvGGHesz-6ecersqQKIWdAW2XNrRF8kesrHRATuY-aSEeJ_AyXoxzh6qDovbN216tsCjPzPN0RVKYIduQD2p-siX1MSPqWJ9rJp-T5VT6xxIm1ug0Wo3d5AMoa4ib7Q6c7A5HNCE0dOjMmaDlv5w09_p_gWJBFGCOQDVkmSEZY2EhD5tuFMRgRcIGBO8BHGdBKU_-k",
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

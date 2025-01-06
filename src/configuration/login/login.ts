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
    "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczowZDA1ODA2NC05MDljLTQyN2YtOTU4ZS1iMjY4MmE2MDc0YmUiLCJhenAiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIG9wZW5pZCBkcml2ZXJzLnJlYWQgaWFtLnVzZXIucmVhZCBhY2NvdW50cy5yZWFkIG1hcC5yZWFkIGFjY291bnQtc2V0dGluZ3MucmVhZCBwaG9uZSBkcml2aW5nLXRpbWUucmVhZCBsaXZlbW9uaXRvci5yZWFkIG1hcmtldHBsYWNlLnJlYWQgdGFncy5yZWFkIGVtYWlsIGdlb2ZlbmNlLnJlYWQiLCJpc3MiOiJodHRwczovL2F1dGguaWFtLnJpby5jbG91ZCIsImV4cCI6MTczNjE3MTEyNCwiaWF0IjoxNzM2MTY3NTI0LCJqdGkiOiJiNDhjYWJiMC02ZmM5LTQ3YjgtOGY3Zi0xYzYyNjViMjNiMmYiLCJjbGllbnRfaWQiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJhY2NvdW50IjoiMmQ4ZmJhZDItZTY1NC00Y2YxLTk2ZWEtZjIxNGQ1ODU2NmQxIiwidGVuYW50IjoicmlvLWJyYXppbC5wcm9kIn0.D8DIOqDjYHClH4GNOBigwUJE0--KeM6lS1QFS6zPKjKeeXSUWhnHZdtKk0CsAgvTlR-qCKcdKEQpfhUwTG-ad-cYZZNWD8WOnA7SqS1MQN5YnJzX559na3L1WKTqvWUWm325rLztg6bZBDjdgoAAioEMTAg6rlvO-V_92ianC4MEIoe7fbgw2OFTf2pvHwQCzaBsdKCycV0SebiGaLZfoVc-4IRmdW7DPyi63bEM-dzY0MCTxeamlKIFOcpeMPaopACnmQ3jwEGI532XOGD8-TI_0SkG0S4NkTIRuibgKOqA5kQYplK3idElInNG7_quNOXvRjRgNGbIH4ME2me7Ve0X_0BcB9oKR-s1GW4Q9Y1ZBR9JExJsyXSQ6msWkSgS1iiQ8irXTXoH4v1JX4klFe22HA8o3iEdhiFV5YZsxZsxUOcveWZFiroKpQDkALLiy6O7Du15ejMbxcFvf15viKiXHosqbj9P6h07EW6bZYEfsPm8ahRF0ZuMVr5jwMm__lsGWyO5oLR8DQtn5CPxbXrM6k8RFi0x70z8aKy_xikHk4lkJXkZEnczuCIwf_u4ywSq_bbxNR_mw38uFuooORxtnWmvBkuZ4RFpuClWb4F3VaO5pZQQlvRtzDBPHwbcY4xYT5wLB9HmLmoB2Fk0ec12oy0zXZJHwdlGMPWiJvQ",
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

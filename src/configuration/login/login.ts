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
  accessToken: "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczpkNjI0MzAwMC1jNWY2LTRmMWEtYjIxOC0yMDk1MjUyZmFmZjEiLCJhenAiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIG9wZW5pZCBkcml2ZXJzLnJlYWQgYWNjb3VudHMucmVhZCBpYW0udXNlci5yZWFkIG1hcC5yZWFkIGFjY291bnQtc2V0dGluZ3MucmVhZCBkcml2aW5nLXRpbWUucmVhZCBsaXZlbW9uaXRvci5yZWFkIHBob25lIG1hcmtldHBsYWNlLnJlYWQgdGFncy5yZWFkIHBsYXRmb3JtLm5vdGlmaWNhdGlvbnMud3JpdGUgZW1haWwgZ2VvZmVuY2UucmVhZCIsImlzcyI6Imh0dHBzOi8vYXV0aC5pYW0ucmlvLmNsb3VkIiwiZXhwIjoxNzUwNDMyMjMwLCJpYXQiOjE3NTA0Mjg2MzAsImp0aSI6IjU0Y2MwZDdkLWY3NjMtNGYzZi05YzIxLWZkOWRlMzgzNzAwYiIsImNsaWVudF9pZCI6IjYwNTBiZTI2LWE2OTQtNDQ5MS04YjRiLTM5MzNjMmZkOThkZSIsImFjY291bnQiOiJlZGNhMDhhYi04OTc5LTQ0MWYtOGIxNi0xNjY4MmUxODgwMTkiLCJ0ZW5hbnQiOiJyaW8tYnJhemlsLnRlc3QifQ.bDas3pUfK4UHIdNT_M_9j1fJ4bZoUqIE7h0Rru0Q57dWHnxjqkMx4u_cSyNDEXXfUMVACSwvWclHZXmCXSud_Hob3Ja8-P0G8V_6zq6FhuS1YLaUdWkcXKthjzu7ivIckZj_0wgzWpiIFkm5hNV8BUgkkslfNPTnp8gDGy3JBTsTfozNHIPQSkMyPJ-U2CtfFYLtrocXi6KteIwqEqOX0PnFYlHIuVFKB7CY4Gapnr3ZxmNKh3hIzNutxEsJum8JYBH5DTFsY0A5QspTLVfm3EFKfZsgbSbq8gZ3pLFCsEohQNxfZxfWZc1ZEaj4e91vXg5y36eyCObtDVbWlm53NOy7M-UzxjZIAMry-4FuUpJeOs0npmpmqYqspJlhJbH3hq3aKhLbwyrhJ_eXn8sIO08XA3Lq-Rehn88KzNbe2_7XKXjxHBf4NdGs3Fno5KGjSHSu9i0C7Jqrt32P_9tT-nAqsRNpsIsbBX36jYQ0bkm5Lr2ymaVx-qesGhAsXoch-OVrMvy-jwIjWQJa7U60cq3BsZBKR-92NaXZ69OEJJRhOjvKiLOVRCqvGoiZtv0ehjs6OOVlIMC3a60lVpPjyo5jpbZyy7bDlibMbQjtW_NBbDRss18TVRI4SKNNTbU-j2l3Glt3vdpwtZ83hMbegS7pCyZE5FK55YVeAdSEGGY",
  //result.access_token,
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

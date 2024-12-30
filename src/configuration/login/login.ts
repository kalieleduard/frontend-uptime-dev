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
    "eyJraWQiOiJjMDNmNDMwMy05OTk4LTRkYmItYjgxNC03OGI0MmIwNmE0NDkiLCJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJwcm9kLXJpby11c2VyczpkNjI0MzAwMC1jNWY2LTRmMWEtYjIxOC0yMDk1MjUyZmFmZjEiLCJhenAiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJzY29wZSI6ImFzc2V0LWFkbWluaXN0cmF0aW9uLnJlYWQgYXNzZXQtaGlzdG9yeS5yZWFkIG9wZW5pZCBkcml2ZXJzLnJlYWQgaWFtLnVzZXIucmVhZCBhY2NvdW50cy5yZWFkIG1hcC5yZWFkIGFjY291bnQtc2V0dGluZ3MucmVhZCBwaG9uZSBkcml2aW5nLXRpbWUucmVhZCBsaXZlbW9uaXRvci5yZWFkIG1hcmtldHBsYWNlLnJlYWQgdGFncy5yZWFkIGVtYWlsIGdlb2ZlbmNlLnJlYWQiLCJpc3MiOiJodHRwczovL2F1dGguaWFtLnJpby5jbG91ZCIsImV4cCI6MTczNTMyOTEwMCwiaWF0IjoxNzM1MzI1NTAwLCJqdGkiOiJiMzU2OWVhOS02OTk5LTRkNzItODkyMi1lNmNiNTExZTlmMDQiLCJjbGllbnRfaWQiOiI2MDUwYmUyNi1hNjk0LTQ0OTEtOGI0Yi0zOTMzYzJmZDk4ZGUiLCJhY2NvdW50IjoiZWRjYTA4YWItODk3OS00NDFmLThiMTYtMTY2ODJlMTg4MDE5IiwidGVuYW50IjoicmlvLWJyYXppbC50ZXN0In0.mhK5GyDve9G2y1uT43-z8mU3Dhs1wrEsrRv5Rksc9_IBvEWltPRYvJgsDKc9MAybdxC_yWu0-nZR8en07V53BVTcVTouiPhhPinsMUUvOQBohT1Y8Yu7UAzzd8Gj91SNsUuMOlRdsP37nBASsfLKmrVfbZt5elHRCLoXrPOj9HkpJRpn0X1lxFjpFE2A3U1L2kHnm3nu6SgQhXj0Z0lv2ghffFDD2GpUTAubPq3O24Qn-5uw1KSpwVFKC1HAI2SyENefEonMakDyQcJaSQU_XvNUtXAvYgK1K5vzCW31c80u0Qe4fw1Cm1kxURNyHyTAcUU1HUwv5IdHUBw6Z5vvKjlAlQVnLo2uPyevXsQsrKuDmxWdi4XUBPlvAd0hDo3kwj5H4wxOl-1B-ioNuwE05P43JWBKRYUQyOAcBJUrcSnXeHXSflcDBXAo02fNPGi3O9hoPLDdJ5iQCX71UFW02gNr331mvM9VO6SAPvQnW2HyXRCOt_5mH9qh-74rZM_fWUQFy6vrLQdf8GJpRnKEq_dCneJie8JI70LhldLpXfbckxHnkkpvtXhAlfKWpX2vRfU8ExMU2TLXyzj2gYdBq1vRH7ayFUwoqARlc-7e9qLYQLSjl-kgGoBt93hOCpWCQ98QffV9YK7eQoK2iPswRtCdiw-iRPo_m4w7EylXs3Q",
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

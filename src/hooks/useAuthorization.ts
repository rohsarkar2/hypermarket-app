import AsyncStorage from "@react-native-async-storage/async-storage";
import { PublicKey, PublicKeyInitData } from "@solana/web3.js";
// @ts-ignore - MWA types - commented out for Expo Go compatibility
// import {
//   Account as AuthorizedAccount,
//   AuthorizationResult,
//   AuthorizeAPI,
//   AuthToken,
//   Base64EncodedAddress,
//   DeauthorizeAPI,
//   SignInPayload,
// } from "@solana-mobile/mobile-wallet-adapter-protocol";

// Stub types for when MWA is not available
type AuthorizedAccount = any;
type AuthorizationResult = any;
type AuthorizeAPI = any;
type AuthToken = any;
type Base64EncodedAddress = string;
type DeauthorizeAPI = any;
type SignInPayload = any;
import { toUint8Array } from "js-base64";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useMemo } from "react";

const CHAIN = "solana";
const CLUSTER = "devnet";
const CHAIN_IDENTIFIER = `${CHAIN}:${CLUSTER}`;

export type Account = Readonly<{
  address: Base64EncodedAddress;
  label?: string;
  publicKey: PublicKey;
}>;

type WalletAuthorization = Readonly<{
  accounts: Account[];
  authToken: AuthToken;
  selectedAccount: Account;
}>;

function getAccountFromAuthorizedAccount(account: AuthorizedAccount): Account {
  return {
    ...account,
    publicKey: getPublicKeyFromAddress(account.address),
  };
}

function getAuthorizationFromAuthorizationResult(
  authorizationResult: AuthorizationResult,
  previouslySelectedAccount?: Account
): WalletAuthorization {
  let selectedAccount: Account;
  if (
    // We have yet to select an account.
    previouslySelectedAccount == null ||
    // The previously selected account is no longer in the set of authorized addresses.
    !authorizationResult.accounts.some(
      (account: any) => account.address === previouslySelectedAccount.address
    )
  ) {
    const firstAccount = authorizationResult.accounts[0];
    selectedAccount = getAccountFromAuthorizedAccount(firstAccount);
  } else {
    selectedAccount = previouslySelectedAccount;
  }
  return {
    accounts: authorizationResult.accounts.map(getAccountFromAuthorizedAccount),
    authToken: authorizationResult.auth_token,
    selectedAccount,
  };
}

function getPublicKeyFromAddress(address: Base64EncodedAddress): PublicKey {
  const publicKeyByteArray = toUint8Array(address);
  return new PublicKey(publicKeyByteArray);
}

function cacheReviver(key: string, value: any) {
  if (key === "publicKey") {
    return new PublicKey(value as PublicKeyInitData);
  } else {
    return value;
  }
}

const AUTHORIZATION_STORAGE_KEY = "sendit-authorization-cache";

async function fetchAuthorization(): Promise<WalletAuthorization | null> {
  try {
    const cacheFetchResult = await AsyncStorage.getItem(
      AUTHORIZATION_STORAGE_KEY
    );

    if (!cacheFetchResult) {
      return null;
    }

    // Return prior authorization, if found.
    return JSON.parse(cacheFetchResult, cacheReviver);
  } catch (error) {
    console.error("Error fetching authorization:", error);
    return null;
  }
}

async function persistAuthorization(
  auth: WalletAuthorization | null
): Promise<void> {
  try {
    if (auth === null) {
      await AsyncStorage.removeItem(AUTHORIZATION_STORAGE_KEY);
    } else {
      await AsyncStorage.setItem(
        AUTHORIZATION_STORAGE_KEY,
        JSON.stringify(auth)
      );
    }
  } catch (error) {
    console.error("Error persisting authorization:", error);
  }
}

export const APP_IDENTITY = {
  name: "Sendit Markets",
  uri: "https://senditmarkets.com",
  //   icon: "https://www.sendit.markets/images/sendit.svg",
  // icon must be a relative URI, removing until we have a local asset
  // icon: "/favicon.ico",
};

export function useAuthorization() {
  const queryClient = useQueryClient();
  const { data: authorization, isLoading } = useQuery({
    queryKey: ["wallet-authorization"],
    queryFn: () => fetchAuthorization(),
  });

  const { mutate: setAuthorization } = useMutation({
    mutationFn: persistAuthorization,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wallet-authorization"] });
    },
  });

  const handleAuthorizationResult = useCallback(
    async (
      authorizationResult: AuthorizationResult
    ): Promise<WalletAuthorization> => {
      const nextAuthorization = getAuthorizationFromAuthorizationResult(
        authorizationResult,
        authorization?.selectedAccount
      );
      await setAuthorization(nextAuthorization);
      return nextAuthorization;
    },
    [authorization, setAuthorization]
  );

  const authorizeSession = useCallback(
    async (wallet: AuthorizeAPI) => {
      const authorizationResult = await wallet.authorize({
        identity: APP_IDENTITY,
        chain: CHAIN_IDENTIFIER,
        auth_token: authorization?.authToken,
      });
      return (await handleAuthorizationResult(authorizationResult))
        .selectedAccount;
    },
    [authorization, handleAuthorizationResult]
  );

  const authorizeSessionWithSignIn = useCallback(
    async (wallet: AuthorizeAPI, signInPayload: SignInPayload) => {
      const authorizationResult = await wallet.authorize({
        identity: APP_IDENTITY,
        chain: CHAIN_IDENTIFIER,
        auth_token: authorization?.authToken,
        sign_in_payload: signInPayload,
      });
      return (await handleAuthorizationResult(authorizationResult))
        .selectedAccount;
    },
    [authorization, handleAuthorizationResult]
  );

  const deauthorizeSession = useCallback(
    async (wallet: DeauthorizeAPI) => {
      if (authorization?.authToken == null) {
        return;
      }
      await wallet.deauthorize({ auth_token: authorization.authToken });
      setAuthorization(null);
    },
    [authorization, setAuthorization]
  );

  return useMemo(
    () => ({
      accounts: authorization?.accounts ?? null,
      authorizeSession,
      authorizeSessionWithSignIn,
      deauthorizeSession,
      selectedAccount: authorization?.selectedAccount ?? null,
      isLoading,
    }),
    [
      authorization,
      authorizeSession,
      authorizeSessionWithSignIn,
      deauthorizeSession,
      isLoading,
    ]
  );
}

import AsyncStorage from "@react-native-async-storage/async-storage";

import { DEMO_MODE } from "@/constants/demo";
import { api } from "@/services/api";

type Credentials = {
  email: string;
  password: string;
};

type RegisterPayload = Credentials & {
  fullName: string;
};

export type AuthUser = {
  id: string;
  fullName: string;
  email: string;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};

export type RegisterResponse = {
  user: AuthUser;
};

type MockAccount = AuthUser & {
  password: string;
};

const MOCK_ACCOUNTS_KEY = "nexrecruit.mock.accounts"; // DEMO REBRAND
const DEFAULT_MOCK_ACCOUNT: MockAccount = {
  id: "demo-user",
  fullName: "Candidate",
  email: "demo@nexrecruit.app", // DEMO REBRAND
  password: "password123",
};

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

async function getMockAccounts(): Promise<MockAccount[]> {
  const stored = await AsyncStorage.getItem(MOCK_ACCOUNTS_KEY);

  if (!stored) {
    await AsyncStorage.setItem(
      MOCK_ACCOUNTS_KEY,
      JSON.stringify([DEFAULT_MOCK_ACCOUNT]),
    );
    return [DEFAULT_MOCK_ACCOUNT];
  }

  try {
    const parsed = JSON.parse(stored) as unknown;

    if (!Array.isArray(parsed)) {
      await AsyncStorage.setItem(
        MOCK_ACCOUNTS_KEY,
        JSON.stringify([DEFAULT_MOCK_ACCOUNT]),
      );
      return [DEFAULT_MOCK_ACCOUNT];
    }

    const accounts = parsed.filter((value): value is MockAccount =>
      Boolean(
        value &&
        typeof value === "object" &&
        typeof (value as MockAccount).id === "string" &&
        typeof (value as MockAccount).fullName === "string" &&
        typeof (value as MockAccount).email === "string" &&
        typeof (value as MockAccount).password === "string",
      ),
    );

    const hasDefault = accounts.some(
      (account) => normalizeEmail(account.email) === DEFAULT_MOCK_ACCOUNT.email,
    );

    if (!hasDefault) {
      accounts.unshift(DEFAULT_MOCK_ACCOUNT);
    }

    await AsyncStorage.setItem(MOCK_ACCOUNTS_KEY, JSON.stringify(accounts));
    return accounts;
  } catch {
    await AsyncStorage.setItem(
      MOCK_ACCOUNTS_KEY,
      JSON.stringify([DEFAULT_MOCK_ACCOUNT]),
    );
    return [DEFAULT_MOCK_ACCOUNT];
  }
}

async function saveMockAccounts(accounts: MockAccount[]): Promise<void> {
  await AsyncStorage.setItem(MOCK_ACCOUNTS_KEY, JSON.stringify(accounts));
}

export async function login(payload: Credentials): Promise<AuthResponse> {
  if (DEMO_MODE) {
    const accounts = await getMockAccounts();
    const normalizedEmail = normalizeEmail(payload.email);

    const account = accounts.find(
      (candidate) =>
        normalizeEmail(candidate.email) === normalizedEmail &&
        candidate.password === payload.password,
    );

    if (!account) {
      throw new Error("Invalid email or password.");
    }

    return {
      token: `mock-jwt-token-${account.id}`,
      user: {
        id: account.id,
        fullName: account.fullName,
        email: account.email,
      },
    };
  }

  const { data } = await api.post<AuthResponse>("/auth/login", payload);
  return data;
}

export async function register(
  payload: RegisterPayload,
): Promise<RegisterResponse> {
  if (DEMO_MODE) {
    const accounts = await getMockAccounts();
    const normalizedEmail = normalizeEmail(payload.email);

    const exists = accounts.some(
      (account) => normalizeEmail(account.email) === normalizedEmail,
    );

    if (exists) {
      throw new Error("An account with this email already exists.");
    }

    const account: MockAccount = {
      id: `mock-${Date.now()}`,
      fullName: payload.fullName.trim() || "Candidate",
      email: payload.email.trim(),
      password: payload.password,
    };

    const nextAccounts = [account, ...accounts];
    await saveMockAccounts(nextAccounts);

    return {
      user: {
        id: account.id,
        fullName: account.fullName,
        email: account.email,
      },
    };
  }

  const { data } = await api.post<AuthResponse>("/auth/register", payload);
  return {
    user: data.user,
  };
}

export async function logout(): Promise<void> {
  try {
    await api.post("/auth/logout");
  } catch (error) {
    if (!DEMO_MODE) {
      throw error;
    }

    // No-op for scaffold mode.
  }
}

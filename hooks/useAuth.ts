import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { TOKEN_KEY } from "@/services/api";
import {
  login as loginService,
  logout as logoutService,
  register as registerService,
  type AuthUser,
} from "@/services/auth";

type LoginPayload = {
  email: string;
  password: string;
};

type RegisterPayload = {
  fullName: string;
  email: string;
  password: string;
};

type AuthContextValue = {
  token: string | null;
  user: AuthUser | null;
  loading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const USER_KEY = "nexrecruit.user"; // DEMO REBRAND

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function bootstrap() {
      try {
        const [storedToken, storedUser] = await Promise.all([
          AsyncStorage.getItem(TOKEN_KEY),
          AsyncStorage.getItem(USER_KEY),
        ]);

        let nextToken: string | null = null;
        let nextUser: AuthUser | null = null;

        if (storedToken && storedUser) {
          try {
            nextUser = JSON.parse(storedUser) as AuthUser;
            nextToken = storedToken;
          } catch {
            await Promise.all([
              AsyncStorage.removeItem(TOKEN_KEY),
              AsyncStorage.removeItem(USER_KEY),
            ]);
          }
        } else if (storedToken || storedUser) {
          // Keep auth state coherent: partial session data should be cleared.
          await Promise.all([
            AsyncStorage.removeItem(TOKEN_KEY),
            AsyncStorage.removeItem(USER_KEY),
          ]);
        }

        setToken(nextToken);
        setUser(nextUser);
      } finally {
        setLoading(false);
      }
    }

    bootstrap();
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const response = await loginService(payload);
    setToken(response.token);
    setUser(response.user);

    await Promise.all([
      AsyncStorage.setItem(TOKEN_KEY, response.token),
      AsyncStorage.setItem(USER_KEY, JSON.stringify(response.user)),
    ]);
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    await registerService(payload);
  }, []);

  const logout = useCallback(async () => {
    await logoutService();
    setToken(null);
    setUser(null);
    await Promise.all([
      AsyncStorage.removeItem(TOKEN_KEY),
      AsyncStorage.removeItem(USER_KEY),
    ]);
  }, []);

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      login,
      register,
      logout,
    }),
    [token, user, loading, login, register, logout],
  );

  return createElement(AuthContext.Provider, { value }, children);
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { AuthContextValue, AuthState } from '../types';
import { getToken, removeToken, saveToken } from '../storage/secureStorage';
import { login } from '../api/authApi';

export const AuthContext = createContext<AuthContextValue>({
  token: null,
  isLoading: true,
  signIn: async () => {},
  signOut: async () => {},
});

export const AuthProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [state, setState] = useState<AuthState>({
    isLoading: true,
    token: null,
  });

  // Restore token on app start (auto-login)
  useEffect(() => {
    (async () => {
      try {
        const token = await getToken();
        setState({ isLoading: false, token });
      } catch (e) {
        setState({ isLoading: false, token: null });
      }
    })();
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    setState(s => ({ ...s, isLoading: true }));
    try {
      const token = await login({ email, password });
      await saveToken(token);
      setState({ isLoading: false, token });
    } catch (e) {
      setState({ isLoading: false, token: null });
      throw e; // so UI can show error
    }
  }, []);

  const signOut = useCallback(async () => {
    setState(s => ({ ...s, isLoading: true }));
    try {
      await removeToken();
    } finally {
      setState({ isLoading: false, token: null });
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      token: state.token,
      isLoading: state.isLoading,
      signIn,
      signOut,
    }),
    [state.token, state.isLoading, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

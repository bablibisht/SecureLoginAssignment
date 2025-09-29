export type AuthState = {
  isLoading: boolean;
  token: string | null;
};

export type AuthContextValue = {
  token: string | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

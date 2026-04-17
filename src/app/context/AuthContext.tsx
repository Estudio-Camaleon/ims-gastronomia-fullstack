"use client";
import { SessionProvider, useSession, signIn, signOut } from "next-auth/react";
import React, { createContext, useContext } from "react";

const AuthContext = createContext<any>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AuthInternalProvider>{children}</AuthInternalProvider>
    </SessionProvider>
  );
}

function AuthInternalProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession();

  const login = async (email: string, pass: string) => {
    const result = await signIn("credentials", {
      redirect: false,
      email,
      password: pass,
    });
    if (result?.error) alert("Error: " + result.error);
  };

  return (
    <AuthContext.Provider value={{ 
      user: session?.user, 
      login, 
      logout: () => signOut(),
      loading: status === "loading"
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
"use client";

import { createContext, useContext } from "react";
import type { User } from "@/types";
import type { UserProviderProps } from "@/types/auth";

const UserContext = createContext<User | null>(null);

const UserProvider = ({
  user,
  children,
}: UserProviderProps) => {
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);

export default UserProvider;

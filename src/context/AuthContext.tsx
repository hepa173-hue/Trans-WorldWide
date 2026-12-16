import React, { createContext, useContext, useState } from 'react';
import { UserProfile } from '../types';
import {
  safeGetStorageItem,
  safeSetStorageItem,
  safeRemoveStorageItem,
} from '../utils/storage';

const USER_PROFILE_KEY = 'tw_user_profile';
const USER_NAME_KEY = 'tw_user_name';
const USER_COMPANY_KEY = 'tw_user_company';

interface AuthContextType {
  user: UserProfile | null;
  loginUser: (profile: UserProfile) => void;
  logoutUser: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loginUser: () => {},
  logoutUser: () => {},
});

export function readStoredUser(): UserProfile | null {
  const raw = safeGetStorageItem(USER_PROFILE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as Partial<UserProfile>;
      if (parsed && typeof parsed.name === 'string' && parsed.name.trim()) {
        return {
          username: typeof parsed.username === 'string' ? parsed.username : parsed.name,
          name: parsed.name,
          company: typeof parsed.company === 'string' ? parsed.company : '',
          email: typeof parsed.email === 'string' ? parsed.email : undefined,
          role: typeof parsed.role === 'string' ? parsed.role : undefined,
          trackingCode: typeof parsed.trackingCode === 'string' ? parsed.trackingCode : undefined,
        };
      }
    } catch {
      // Ignore malformed stored JSON
    }
  }

  const fallbackName = safeGetStorageItem(USER_NAME_KEY);
  const fallbackCompany = safeGetStorageItem(USER_COMPANY_KEY);
  if (fallbackName) {
    return {
      username: fallbackName,
      name: fallbackName,
      company: fallbackCompany || '',
    };
  }

  return null;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => readStoredUser());

  const loginUser = (profile: UserProfile) => {
    const cleanProfile: UserProfile = {
      username: profile.username.trim(),
      name: profile.name.trim(),
      company: profile.company.trim(),
      email: profile.email?.trim() || undefined,
      role: profile.role?.trim() || undefined,
      trackingCode: profile.trackingCode?.trim() || undefined,
    };

    setUser(cleanProfile);
    safeSetStorageItem(USER_PROFILE_KEY, JSON.stringify(cleanProfile));
    safeSetStorageItem(USER_NAME_KEY, cleanProfile.name);
    safeSetStorageItem(USER_COMPANY_KEY, cleanProfile.company);
  };

  const logoutUser = () => {
    setUser(null);
    safeRemoveStorageItem(USER_PROFILE_KEY);
    safeRemoveStorageItem(USER_NAME_KEY);
    safeRemoveStorageItem(USER_COMPANY_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, loginUser, logoutUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

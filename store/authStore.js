import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { jwtDecode } from "jwt-decode";

const useAuthStore = create(
  persist(
    (set, get) => ({
      token: null,
      isLoggedIn: false,
      role: null,
      userData: null,
      isHydrated: false,

      // Actions
      setToken: (token) => {
        if (token) {
          try {
            const decoded = jwtDecode(token);
            set({
              token,
              isLoggedIn: true,
              role: decoded?.role || null,
              userData: decoded,
            });
          } catch (error) {
            console.error("Invalid token:", error);
            get().logout();
          }
        } else {
          get().logout();
        }
      },

      logout: () => {
        set({
          token: null,
          isLoggedIn: false,
          role: null,
          userData: null,
        });
      },

      setHydrated: (hydrated) => {
        set({ isHydrated: hydrated });
      },

      // Initialize token on app start
      initialize: () => {
        const token = get().token;
        if (token) {
          get().setToken(token);
        }
        get().setHydrated(true);
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => {
        // Only use localStorage on client side
        if (typeof window !== "undefined") {
          return localStorage;
        }
        // Return a mock storage for SSR
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };
      }),
      partialize: (state) => ({
        token: state.token,
      }),
    }
  )
);

export default useAuthStore;

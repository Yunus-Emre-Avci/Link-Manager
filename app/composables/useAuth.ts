import type { User } from "@prisma/client";

export const useAuth = () => {
  const user = useState<any | null>("user", () => null);
  const loading = useState("authLoading", () => false);

  const fetchUser = async () => {
    if (loading.value) return;

    try {
      // On server, we must forward cookies for the internal fetch to work
      const headers = useRequestHeaders(["cookie"]) as Record<string, string>;

      const { data, error } = await useFetch<{ user: Omit<User, "password"> }>(
        "/api/auth/me",
        {
          headers,
          // Use a fixed key to benefit from SSR state transfer
          key: "auth_user_me",
        }
      );

      if (error.value || !data.value) {
        user.value = null;
      } else {
        user.value = data.value.user;
      }
    } catch (error) {
      user.value = null;
    }
  };

  const login = async (email: string, password: string) => {
    loading.value = true;
    try {
      const { data, error } = await useFetch<any>("/api/auth/login", {
        method: "POST",
        body: { email, password },
      });

      if (error.value) {
        throw new Error(error.value.data?.message || "Login failed");
      }

      if (data.value) {
        user.value = data.value.user;
        await navigateTo("/");
      }
    } finally {
      loading.value = false;
    }
  };

  const register = async (email: string, password: string) => {
    loading.value = true;
    try {
      const { data, error } = await useFetch<any>("/api/auth/register", {
        method: "POST",
        body: { email, password },
      });

      if (error.value) {
        throw new Error(error.value.data?.message || "Registration failed");
      }

      if (data.value) {
        user.value = data.value.user;
        await navigateTo("/");
      }
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    await useFetch("/api/auth/logout", { method: "POST" });
    user.value = null;
    await navigateTo("/login");
  };

  const setUser = (userData: any) => {
    user.value = userData;
  };

  return {
    user,
    loading,
    login,
    register,
    logout,
    fetchUser,
    setUser,
  };
};

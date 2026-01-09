export default defineNuxtRouteMiddleware(async (to) => {
  const { user, fetchUser } = useAuth();

  // If user is not loaded yet, try to fetch from session
  if (!user.value) {
    await fetchUser();
  }

  // Public routes
  const publicRoutes = ["/login", "/register"];
  const isPublicRoute = publicRoutes.includes(to.path);

  // Redirect logic
  if (!user.value && !isPublicRoute) {
    return navigateTo("/login");
  }

  if (user.value && isPublicRoute) {
    return navigateTo("/");
  }
});

export default defineEventHandler(async (event) => {
  clearSessionCookie(event);

  return {
    success: true,
    message: "Logged out successfully",
  };
});

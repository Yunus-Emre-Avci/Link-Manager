export default defineEventHandler(async (event) => {
  const { email, password } = await readBody(event);

  // Validation
  if (!email || !password) {
    throw createError({
      statusCode: 400,
      message: "Email and password are required",
    });
  }

  // Find user
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw createError({
      statusCode: 401,
      message: "Invalid email or password",
    });
  }

  // Verify password
  const isValidPassword = await verifyPassword(password, user.password);

  if (!isValidPassword) {
    throw createError({
      statusCode: 401,
      message: "Invalid email or password",
    });
  }

  // Set session cookie
  setSessionCookie(event, user.id);

  return {
    success: true,
    user: {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt,
    },
  };
});

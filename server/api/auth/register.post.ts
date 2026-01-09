export default defineEventHandler(async (event) => {
  const { email, password } = await readBody(event);

  // Validation
  if (!email || !password) {
    throw createError({
      statusCode: 400,
      message: "Email and password are required",
    });
  }

  if (password.length < 6) {
    throw createError({
      statusCode: 400,
      message: "Password must be at least 6 characters",
    });
  }

  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw createError({
      statusCode: 400,
      message: "User with this email already exists",
    });
  }

  // Hash password and create user
  const hashedPassword = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
    },
    select: {
      id: true,
      email: true,
      createdAt: true,
    },
  });

  // Set session cookie
  setSessionCookie(event, user.id);

  return {
    success: true,
    user,
  };
});

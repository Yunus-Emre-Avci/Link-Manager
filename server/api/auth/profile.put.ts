export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  const body = await readBody(event);

  try {
    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        username: body.username?.trim() || null,
        firstName: body.firstName?.trim() || null,
        lastName: body.lastName?.trim() || null,
        email: body.email?.trim(),
      },
      select: {
        id: true,
        email: true,
        username: true,
        firstName: true,
        lastName: true,
        createdAt: true,
      },
    });

    return updatedUser;
  } catch (error: any) {
    if (error.code === "P2002") {
      const field = error.meta?.target?.[0] || "field";
      throw createError({
        statusCode: 400,
        message: `This ${field} is already taken.`,
      });
    }
    throw error;
  }
});

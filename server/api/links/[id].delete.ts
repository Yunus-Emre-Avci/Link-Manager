export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  const id = getRouterParam(event, "id");

  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Link ID is required",
    });
  }

  // Verify ownership before deletion
  const link = await prisma.link.findFirst({
    where: {
      id,
      userId: user.id,
    },
  });

  if (!link) {
    throw createError({
      statusCode: 404,
      message: "Link not found",
    });
  }

  await prisma.link.delete({
    where: { id },
  });

  return {
    success: true,
    message: "Link deleted successfully",
  };
});

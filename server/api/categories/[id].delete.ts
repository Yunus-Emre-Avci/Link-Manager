export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  const id = getRouterParam(event, "id");

  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Category ID is required",
    });
  }

  // Verify ownership before deletion
  const category = await prisma.category.findFirst({
    where: {
      id,
      userId: user.id,
    },
  });

  if (!category) {
    throw createError({
      statusCode: 404,
      message: "Category not found",
    });
  }

  await prisma.category.delete({
    where: { id },
  });

  return {
    success: true,
    message: "Category deleted successfully",
  };
});

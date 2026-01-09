export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  const id = getRouterParam(event, "id");
  const body = await readBody(event);

  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Category ID is required",
    });
  }

  // Verify ownership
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

  const updatedCategory = await prisma.category.update({
    where: { id },
    data: {
      name: body.name?.trim(),
    },
  });

  return updatedCategory;
});

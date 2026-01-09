export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  const { name } = await readBody(event);

  if (!name || name.trim().length === 0) {
    throw createError({
      statusCode: 400,
      message: "Category name is required",
    });
  }

  const category = await prisma.category.create({
    data: {
      name: name.trim(),
      userId: user.id,
    },
  });

  return category;
});

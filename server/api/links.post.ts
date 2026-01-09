export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  const { title, url, description, imageUrl, categoryId } = await readBody(
    event
  );

  // Validation
  if (!title || title.trim().length === 0) {
    throw createError({
      statusCode: 400,
      message: "Title is required",
    });
  }

  if (!url || url.trim().length === 0) {
    throw createError({
      statusCode: 400,
      message: "URL is required",
    });
  }

  if (!categoryId) {
    throw createError({
      statusCode: 400,
      message: "Category is required",
    });
  }

  // Verify category ownership
  const category = await prisma.category.findFirst({
    where: {
      id: categoryId,
      userId: user.id,
    },
  });

  if (!category) {
    throw createError({
      statusCode: 404,
      message: "Category not found",
    });
  }

  const link = await prisma.link.create({
    data: {
      title: title.trim(),
      url: url.trim(),
      description: description?.trim() || null,
      imageUrl: imageUrl?.trim() || null,
      categoryId,
      userId: user.id,
    },
    include: {
      category: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  return link;
});

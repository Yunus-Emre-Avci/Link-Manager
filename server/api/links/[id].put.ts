export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  const id = getRouterParam(event, "id");
  const body = await readBody(event);

  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Link ID is required",
    });
  }

  // Verify ownership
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

  const updatedLink = await prisma.link.update({
    where: { id },
    data: {
      title: body.title?.trim(),
      url: body.url?.trim(),
      description: body.description?.trim(),
      imageUrl: body.imageUrl?.trim(),
      categoryId: body.categoryId,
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

  return updatedLink;
});

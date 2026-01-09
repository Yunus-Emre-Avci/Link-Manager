export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);
  const query = getQuery(event);
  const categoryId = query.categoryId as string | undefined;

  const links = await prisma.link.findMany({
    where: {
      userId: user.id,
      ...(categoryId && { categoryId }),
    },
    include: {
      category: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return links;
});

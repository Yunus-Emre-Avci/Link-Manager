export default defineEventHandler(async (event) => {
  const user = await requireAuth(event);

  const categories = await prisma.category.findMany({
    where: {
      userId: user.id,
    },
    include: {
      _count: {
        select: { links: true },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return categories;
});

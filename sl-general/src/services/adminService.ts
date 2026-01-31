import {prisma} from 'src/db/prisma';

export const getAdminById = async (id: number) => {
  return await prisma.admin.findUnique({
    where: {id},
    select: {
      id: true,
      email: true,
      fullName: true,
      username: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

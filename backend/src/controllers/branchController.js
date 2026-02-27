import { prisma } from '../config/prisma.js';

export const listBranches = async (req, res, next) => {
  try {
    const branches = await prisma.branch.findMany({
      where: { organizationId: req.user.organizationId },
      orderBy: { createdAt: 'asc' },
    });
    return res.json(branches);
  } catch (err) {
    return next(err);
  }
};

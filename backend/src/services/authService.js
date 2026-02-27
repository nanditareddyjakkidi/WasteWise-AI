import bcrypt from 'bcryptjs';
import { prisma } from '../config/prisma.js';
import { signAccessToken, signRefreshToken } from '../utils/jwt.js';

export const registerUser = async ({ name, email, password, role = 'OWNER', organizationName }) => {
  const passwordHash = await bcrypt.hash(password, 10);

  const organization = await prisma.organization.create({
    data: {
      name: organizationName || `${name || email.split('@')[0]}'s Organization`,
      users: {
        create: [{ email, passwordHash, role }],
      },
      branches: {
        create: [{ name: 'Bengaluru - Koramangala', location: 'Bengaluru' }],
      },
    },
    include: { users: true },
  });

  const user = organization.users[0];
  const payload = { userId: user.id, organizationId: user.organizationId, role: user.role };
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
    user,
  };
};

export const loginUser = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }

  const payload = { userId: user.id, organizationId: user.organizationId, role: user.role };
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
    user,
  };
};

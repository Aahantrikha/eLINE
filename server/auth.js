import 'dotenv/config';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import prisma from './database.js';

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET || JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET must be at least 32 characters');
}

export const authMiddleware = {
  // Generate JWT token
  generateToken(user) {
    return jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
  },

  // Verify JWT token
  verifyToken(token) {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (error) {
      return null;
    }
  },

  // Hash password
  async hashPassword(password) {
    return await bcrypt.hash(password, 10);
  },

  // Compare password
  async comparePassword(password, hash) {
    return await bcrypt.compare(password, hash);
  },

  // Middleware to protect routes
  requireAuth(req, res, next) {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = authMiddleware.verifyToken(token);
    
    if (!decoded) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    req.user = decoded;
    next();
  },

  // Middleware to require admin role
  requireAdmin(req, res, next) {
    if (req.user.role !== 'admin' && req.user.role !== 'super_admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    next();
  }
};

// Create default admin if not exists
export async function ensureDefaultAdmin() {
  const adminCount = await prisma.admin.count();
  if (adminCount === 0) {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;
    if (!email || !password || password.length < 32) {
      throw new Error('ADMIN_EMAIL and a 32-character ADMIN_PASSWORD are required for first setup');
    }
    const passwordHash = await authMiddleware.hashPassword(password);
    await prisma.admin.create({
      data: { name: 'Super Admin', email, passwordHash, role: 'super_admin' }
    });
    console.log('✅ Initial admin created');
  }
}

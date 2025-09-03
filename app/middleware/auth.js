import { verifyToken } from '../services/tokenService.js';

export function authRequired(req, res, next) {
  try {
    const header = req.headers['authorization'] || '';
    const [scheme, token] = header.split(' ');

    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({ message: 'Missing or invalid Authorization header' });
    }

    const payload = verifyToken(token, process.env.JWT_SECRET);

    req.user = {
      id: payload.sub,
      username: payload.username,
      email: payload.email,
      role: payload.role
    };

    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

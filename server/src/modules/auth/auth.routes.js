
import { Router } from 'express';
import {
  register,
  login,
  refresh,
  logout,
  getMe,
} from './auth.controller.js';
import {
  registerSchema,
  loginSchema,
} from './auth.validation.js';
import validate from '../../middleware/validateSchema.js';
import { authenticate } from '../../middleware/authenticate.js';
import rateLimit from '../../middleware/rateLimit.js';

const router = Router();

// const validate = (schema) => (req, res, next) => {
//   const result = schema.safeParse(req.body);

//   if (!result.success) {
//     return res.status(400).json({
//       success: false,
//       message: 'Validation failed',
//       errors: result.error.issues.map((issue) => ({
//         field: issue.path.join('.'),
//         message: issue.message,
//       })),
//     });
//   }

//   req.body = result.data;
//   next();
// };

router.post('/register', validate(registerSchema), register);
router.post('/login',rateLimit(5), validate(loginSchema), login);
router.post('/refresh', refresh);
router.post('/logout', logout);
router.get('/me', authenticate, getMe);

export default router;

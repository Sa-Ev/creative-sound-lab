import {
  changePassword,
  checkAdminExists,
  deleteAdmin,
  loginAdmin,
  registerAdmin,
  requestPasswordReset,
  testEmailConfig,
} from 'src/controllers/authController';
import {protect} from 'src/middleware/authMiddleware';
import {Router} from 'express';

const router = Router();

// Public routes
router.get('/admin-exists', checkAdminExists);
router.post('/register', registerAdmin);
router.post('/app-data', loginAdmin);
router.post('/reset-password', requestPasswordReset);

// Protected routes (require authentication)
router.delete('/delete-admin', protect, deleteAdmin);
router.put('/change-password', protect, changePassword);

// Test route
router.get('/test-email', testEmailConfig);
export {router as authRouter};

import { Router } from 'express';
import { getUserProfile, followUser, searchUsers, getSuggestedUsers } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/search', searchUsers);
router.get('/suggested', protect, getSuggestedUsers);
router.get('/:username', getUserProfile);
router.patch('/:id/follow', protect, followUser);

export default router;

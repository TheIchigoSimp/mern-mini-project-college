import { Router } from 'express';
import { createPost, getFeed, getPost, likePost, addComment, deletePost, searchPosts } from '../controllers/postController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/feed', getFeed);
router.get('/search', searchPosts);
router.get('/:id', getPost);
router.post('/', protect, createPost);
router.patch('/:id/like', protect, likePost);
router.post('/:id/comments', protect, addComment);
router.delete('/:id', protect, deletePost);

export default router;

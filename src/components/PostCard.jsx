import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageSquare, GitFork, ExternalLink, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import UserAvatar from './UserAvatar';
import CommentSection from './CommentSection';
import { useAuth } from '../context/AuthContext';
import { timeAgo } from '../lib/utils';
import api from '../lib/api';

export default function PostCard({ post, onUpdate }) {
  const { user } = useAuth();
  const [liked, setLiked] = useState(post.likes?.includes(user?._id));
  const [likeCount, setLikeCount] = useState(post.likes?.length || 0);
  const [showComments, setShowComments] = useState(false);
  const [sparkAnim, setSparkAnim] = useState(false);

  const handleLike = async () => {
    if (!user) return;
    try {
      const { data } = await api.patch(`/posts/${post._id}/like`);
      setLiked(data.liked);
      setLikeCount(data.likes.length);
      if (data.liked) {
        setSparkAnim(true);
        setTimeout(() => setSparkAnim(false), 600);
      }
    } catch (err) {
      console.error('Like failed:', err);
    }
  };

  const isProject = post.type === 'project';
  const isTil = post.type === 'til';

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-surface-container-high rounded-md overflow-hidden"
    >
      {/* Post header */}
      <div className="p-4 pb-2 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Link to={`/profile/${post.author?.username}`}>
            <UserAvatar user={post.author} size="md" />
          </Link>
          <div>
            <Link to={`/profile/${post.author?.username}`} className="font-mono text-sm text-white hover:text-primary transition-colors">
              {post.author?.username}
            </Link>
            <p className="text-xs text-on-surface-variant">{post.author?.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isTil && (
            <span className="text-[10px] font-mono bg-secondary/15 text-secondary px-2 py-0.5 rounded-sm border-l-2 border-secondary">
              TIL
            </span>
          )}
          <span className="text-xs text-on-surface-variant font-mono">{timeAgo(post.createdAt)}</span>
        </div>
      </div>

      {/* Post body */}
      <div className="px-4 pb-3">
        <h2 className="font-display text-base font-semibold text-white mb-1.5 tracking-tight">
          {post.title}
        </h2>

        {isTil ? (
          <blockquote className="text-sm text-on-surface-variant bg-surface-container-low p-3 rounded-sm border-l-2 border-primary/40 font-body leading-relaxed">
            "{post.description}"
          </blockquote>
        ) : (
          <p className="text-sm text-on-surface-variant font-body leading-relaxed">
            {post.description}
          </p>
        )}

        {/* Commit density bar */}
        {isProject && post.commitDensity && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider">Commit_Density</span>
            <div className="flex-1 bg-surface-container-low rounded-full h-1.5">
              <div className={`commit-bar ${post.commitDensity}`} />
            </div>
          </div>
        )}

        {/* Tech stack tags */}
        {post.techStack?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {post.techStack.map(tech => (
              <span key={tech} className="tech-tag">{tech}</span>
            ))}
          </div>
        )}

        {/* Open roles */}
        {post.rolesOpen?.length > 0 && (
          <div className="mt-3 space-y-1.5">
            <span className="text-[10px] font-mono text-primary uppercase tracking-wider flex items-center gap-1">
              <Users size={12} /> Open_Roles
            </span>
            {post.rolesOpen.map((role, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <span className="text-secondary font-mono">{role.title}</span>
                {role.description && (
                  <span className="text-on-surface-variant">— {role.description}</span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* GitHub link */}
        {post.githubUrl && (
          <a
            href={post.githubUrl}
            target="_blank"
            rel="noopener"
            className="mt-3 inline-flex items-center gap-1.5 text-xs text-secondary hover:text-secondary-dim transition-colors font-mono"
          >
            <ExternalLink size={12} />
            View Repository
          </a>
        )}
      </div>

      {/* Actions bar */}
      <div className="px-4 py-2.5 flex items-center gap-5 border-t border-outline-variant/10">
        <button
          onClick={handleLike}
          className={`flex items-center gap-1.5 text-sm transition-all duration-200 group ${
            liked ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          <motion.div
            animate={sparkAnim ? { scale: [1, 1.4, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            <Heart
              size={16}
              strokeWidth={1.5}
              fill={liked ? 'currentColor' : 'none'}
            />
          </motion.div>
          <span className="font-mono text-xs">{likeCount}</span>
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-secondary transition-colors"
        >
          <MessageSquare size={16} strokeWidth={1.5} />
          <span className="font-mono text-xs">{post.comments?.length || 0}</span>
        </button>

        {isProject && (
          <button className="flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-tertiary transition-colors">
            <GitFork size={16} strokeWidth={1.5} />
            <span className="font-mono text-xs">Fork</span>
          </button>
        )}
      </div>

      {/* Comments section */}
      {showComments && (
        <CommentSection postId={post._id} comments={post.comments} onUpdate={onUpdate} />
      )}
    </motion.article>
  );
}

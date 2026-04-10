import { useState } from 'react';
import { Send } from 'lucide-react';
import UserAvatar from './UserAvatar';
import { useAuth } from '../context/AuthContext';
import { timeAgo } from '../lib/utils';
import api from '../lib/api';

export default function CommentSection({ postId, comments = [], onUpdate }) {
  const { user } = useAuth();
  const [text, setText] = useState('');
  const [localComments, setLocalComments] = useState(comments);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() || !user) return;

    setSubmitting(true);
    try {
      const { data } = await api.post(`/posts/${postId}/comments`, { text: text.trim() });
      setLocalComments(prev => [data, ...prev]);
      setText('');
      if (onUpdate) onUpdate();
    } catch (err) {
      console.error('Comment failed:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="border-t border-outline-variant/10">
      {/* Existing comments */}
      <div className="px-4 py-2 space-y-3 max-h-60 overflow-y-auto">
        {localComments.map((comment, i) => (
          <div key={comment._id || i} className="flex gap-2.5 animate-fade-in">
            <UserAvatar user={comment.author} size="sm" />
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xs text-white">{comment.author?.username}</span>
                <span className="text-[10px] text-on-surface-variant font-mono">{timeAgo(comment.createdAt)}</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed mt-0.5">{comment.text}</p>
            </div>
          </div>
        ))}
        {localComments.length === 0 && (
          <p className="text-xs text-on-surface-variant/50 text-center py-2 font-mono">No comments yet. Start a thread.</p>
        )}
      </div>

      {/* Comment input */}
      {user && (
        <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-3 bg-surface-container-low">
          <UserAvatar user={user} size="sm" />
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment..."
            className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-on-surface-variant/40"
            maxLength={500}
          />
          <button
            type="submit"
            disabled={!text.trim() || submitting}
            className="text-primary hover:text-primary-container disabled:text-outline transition-colors"
          >
            <Send size={16} strokeWidth={1.5} />
          </button>
        </form>
      )}
    </div>
  );
}

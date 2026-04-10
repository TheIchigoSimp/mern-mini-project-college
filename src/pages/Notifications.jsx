import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, GitPullRequest, MessageSquare, Heart, UserPlus, RefreshCw, CheckCheck } from 'lucide-react';
import UserAvatar from '../components/UserAvatar';
import { useAuth } from '../context/AuthContext';
import { timeAgo } from '../lib/utils';
import api from '../lib/api';

export default function Notifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const { data } = await api.get('/notifications');
      setNotifications(data.notifications);
      setUnreadCount(data.unreadCount);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markAllRead = async () => {
    try {
      await api.patch('/notifications/read');
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch (err) {
      console.error(err);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'like': return <Heart size={16} className="text-primary" />;
      case 'comment': return <MessageSquare size={16} className="text-secondary" />;
      case 'follow': return <UserPlus size={16} className="text-tertiary" />;
      case 'collab_request': return <GitPullRequest size={16} className="text-primary" />;
      case 'system': return <RefreshCw size={16} className="text-on-surface-variant" />;
      default: return <Bell size={16} className="text-on-surface-variant" />;
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'collab_request': return 'Collaboration request';
      case 'comment': return 'Comment';
      case 'like': return 'Like';
      case 'follow': return 'New follower';
      case 'system': return 'System';
      default: return 'Notification';
    }
  };

  return (
    <div className="max-w-2xl mx-auto pb-20 md:pb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="font-display text-xl font-bold text-white">Activity</h1>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-ghost text-xs font-mono flex items-center gap-1.5">
            <CheckCheck size={14} /> Mark all read
          </button>
        )}
      </div>
      <p className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider mb-6">
        Real-time telemetry of your collaborative ecosystem. Priority interrupts highlighted in neon.
      </p>

      {/* Notifications list */}
      <div className="space-y-1">
        {loading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="bg-surface-container-high rounded-md p-4 animate-pulse flex gap-3">
              <div className="w-8 h-8 rounded-sm bg-surface-container" />
              <div className="flex-1 space-y-2">
                <div className="w-3/4 h-3 rounded-sm bg-surface-container" />
                <div className="w-1/2 h-2.5 rounded-sm bg-surface-container" />
              </div>
            </div>
          ))
        ) : (
          notifications.map((notif, i) => (
            <motion.div
              key={notif._id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-md p-4 flex items-start gap-3 transition-colors ${
                notif.read ? 'bg-surface-container' : 'bg-surface-container-high'
              }`}
            >
              {/* Icon */}
              <div className="mt-0.5 flex-shrink-0">
                {getIcon(notif.type)}
              </div>

              {/* Sender avatar */}
              {notif.sender && (
                <UserAvatar user={notif.sender} size="sm" />
              )}

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-on-surface-variant tracking-wider">
                      {getTypeLabel(notif.type)}
                    </span>
                    <p className="text-sm text-white mt-0.5">
                      {notif.sender && (
                        <span className="font-mono text-primary">{notif.sender.username}</span>
                      )}{' '}
                      {notif.message}
                    </p>
                    {notif.post?.title && (
                      <p className="text-xs text-on-surface-variant font-mono mt-0.5">
                        → {notif.post.title}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {!notif.read && (
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    )}
                    <span className="text-[10px] text-on-surface-variant font-mono">{timeAgo(notif.createdAt)}</span>
                  </div>
                </div>

                {/* Action buttons for collab requests */}
                {notif.type === 'collab_request' && !notif.read && (
                  <div className="flex gap-2 mt-2">
                    <button className="btn-primary text-xs py-1 px-3">Accept</button>
                    <button className="btn-ghost text-xs py-1 px-3">Decline</button>
                  </div>
                )}
              </div>
            </motion.div>
          ))
        )}

        {!loading && notifications.length === 0 && (
          <div className="text-center py-12">
            <Bell size={32} className="mx-auto text-outline mb-2" />
            <p className="font-mono text-sm text-on-surface-variant">No notifications yet.</p>
            <p className="text-xs text-on-surface-variant/50 mt-1">Ship something to get some.</p>
          </div>
        )}
      </div>
    </div>
  );
}

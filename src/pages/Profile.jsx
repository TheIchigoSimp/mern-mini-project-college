import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, GitBranch, Flame, UserPlus, UserMinus } from 'lucide-react';
import UserAvatar from '../components/UserAvatar';
import PostCard from '../components/PostCard';
import { ProfileSkeleton, PostSkeleton } from '../components/Skeletons';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';

export default function Profile() {
  const { username } = useParams();
  const { user: currentUser, updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  const isOwnProfile = currentUser?.username === username;

  useEffect(() => {
    fetchProfile();
  }, [username]);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/users/${username}`);
      setProfile(data.user);
      setPosts(data.posts);
      setIsFollowing(data.user.followers?.some(f => f._id === currentUser?._id));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    try {
      const { data } = await api.patch(`/users/${profile._id}/follow`);
      setIsFollowing(data.following);
      setProfile(prev => ({
        ...prev,
        followers: data.following
          ? [...prev.followers, { _id: currentUser._id }]
          : prev.followers.filter(f => f._id !== currentUser._id),
      }));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto pb-20 md:pb-6">
        <ProfileSkeleton />
        <div className="mt-8 space-y-4">
          {[1, 2].map(i => <PostSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <p className="font-mono text-on-surface-variant">User not found.</p>
      </div>
    );
  }

  const stats = [
    { label: 'Projects', value: posts.filter(p => p.type === 'project').length },
    { label: 'Followers', value: profile.followers?.length || 0 },
    { label: 'Following', value: profile.following?.length || 0 },
  ];

  return (
    <div className="max-w-2xl mx-auto pb-20 md:pb-6">
      {/* Profile header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-6"
      >
        {/* GitHub link */}
        {profile.githubUrl && (
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 text-xs text-secondary font-mono mb-4 hover:text-secondary-dim transition-colors"
          >
            <ExternalLink size={12} />
            {profile.githubUrl.replace('https://', '')}
          </a>
        )}

        <div className="flex items-start gap-5">
          <UserAvatar user={profile} size="xl" />
          <div className="flex-1 min-w-0">
            <h1 className="font-display text-2xl font-bold text-white">{profile.username}</h1>
            <p className="text-sm text-on-surface-variant mt-0.5">{profile.bio}</p>

            {/* Techs */}
            {profile.techStack?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {profile.techStack.map(t => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            )}

            {/* Follow button */}
            {!isOwnProfile && currentUser && (
              <button
                onClick={handleFollow}
                className={`mt-3 flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-sm transition-all ${
                  isFollowing
                    ? 'bg-surface-container-highest text-on-surface-variant hover:text-error hover:bg-error/10'
                    : 'btn-primary'
                }`}
              >
                {isFollowing ? <><UserMinus size={14} /> Unfollow</> : <><UserPlus size={14} /> Follow</>}
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Session stats */}
      <div className="mb-6">
        <h3 className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider mb-3">Session Stats</h3>
        <div className="grid grid-cols-3 gap-3">
          {stats.map(stat => (
            <div key={stat.label} className="bg-surface-container-high rounded-md p-3 text-center">
              <p className="font-mono text-lg font-semibold text-white">{stat.value}</p>
              <p className="text-[10px] font-mono text-on-surface-variant uppercase">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Streak */}
      {profile.streak > 0 && (
        <div className="bg-surface-container-high rounded-md p-3 mb-6 flex items-center gap-3">
          <Flame size={20} className="text-primary" />
          <div>
            <h3 className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider">TIL Streak</h3>
            <p className="font-mono text-sm text-white">{profile.streak} Days</p>
          </div>
        </div>
      )}

      {/* User's posts */}
      <div>
        <h3 className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider mb-3">
          Projects & TILs ({posts.length})
        </h3>
        <div className="space-y-4">
          {posts.map(post => (
            <PostCard key={post._id} post={post} onUpdate={fetchProfile} />
          ))}
          {posts.length === 0 && (
            <p className="text-sm text-on-surface-variant/50 font-mono text-center py-8">
              No projects shipped yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

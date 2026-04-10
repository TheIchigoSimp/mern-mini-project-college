import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Zap, Calendar } from 'lucide-react';
import PostCard from '../components/PostCard';
import { PostSkeleton } from '../components/Skeletons';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';

export default function HomeFeed() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchPosts = async (p = 1) => {
    try {
      const { data } = await api.get(`/posts/feed?page=${p}&limit=10`);
      if (p === 1) {
        setPosts(data.posts);
      } else {
        setPosts(prev => [...prev, ...data.posts]);
      }
      setHasMore(data.hasMore);
    } catch (err) {
      console.error('Feed fetch failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPosts(); }, []);

  const loadMore = () => {
    const next = page + 1;
    setPage(next);
    fetchPosts(next);
  };

  const trendingStacks = [
    { name: 'Typescript/Next.js', trend: '+12%', up: true },
    { name: 'Rust/Wasm', trend: '+8%', up: true },
    { name: 'Go/Kubernetes', trend: '-2%', up: false },
  ];

  const activeSprints = [
    { name: 'UI_REFACTOR_V2', type: 'sprint' },
    { name: 'AUTH_SERVICE_RUST', type: 'sprint' },
    { name: 'GLOBAL_HACK_2024', type: 'event' },
  ];

  return (
    <div className="max-w-2xl mx-auto pb-20 md:pb-6">
      {/* System status header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-widest">System Status</span>
        </div>
        <h1 className="font-display text-xl font-bold text-white">Feed</h1>
      </div>

      {/* Trending stacks sidebar widget */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        {/* Trending stacks */}
        <div className="bg-surface-container-high rounded-md p-3">
          <h3 className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <TrendingUp size={12} /> Trending_Stacks
          </h3>
          <div className="space-y-2">
            {trendingStacks.map(stack => (
              <div key={stack.name} className="flex items-center justify-between">
                <span className="text-xs font-mono text-white">{stack.name}</span>
                <span className={`text-xs font-mono ${stack.up ? 'text-primary' : 'text-error'}`}>
                  {stack.trend}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Active sprints */}
        <div className="bg-surface-container-high rounded-md p-3">
          <h3 className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Zap size={12} /> Active_Sprints
          </h3>
          <div className="space-y-2">
            {activeSprints.map(sprint => (
              <div key={sprint.name} className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${sprint.type === 'event' ? 'bg-secondary' : 'bg-primary'}`} />
                <span className="text-xs font-mono text-white">{sprint.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick stat */}
        <div className="bg-surface-container-high rounded-md p-3 flex flex-col justify-between">
          <h3 className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider flex items-center gap-1.5">
            <Calendar size={12} /> Event_Incoming
          </h3>
          <div className="mt-2">
            <p className="font-mono text-sm text-secondary">GLOBAL_HACK_2024</p>
            <p className="text-[10px] text-on-surface-variant mt-0.5">48 hours • Remote</p>
          </div>
        </div>
      </div>

      {/* Posts feed */}
      <div className="space-y-4">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => <PostSkeleton key={i} />)
        ) : (
          posts.map(post => (
            <PostCard key={post._id} post={post} onUpdate={() => fetchPosts(1)} />
          ))
        )}

        {!loading && posts.length === 0 && (
          <div className="text-center py-12">
            <p className="font-mono text-on-surface-variant">No posts in the feed yet.</p>
            <p className="text-xs text-on-surface-variant/50 mt-1">Be the first to ship something.</p>
          </div>
        )}

        {hasMore && !loading && (
          <button
            onClick={loadMore}
            className="btn-ghost w-full font-mono text-xs"
          >
            Load More
          </button>
        )}
      </div>
    </div>
  );
}

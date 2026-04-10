import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, Terminal, Users, TrendingUp } from 'lucide-react';
import UserAvatar from '../components/UserAvatar';
import PostCard from '../components/PostCard';
import { CardSkeleton } from '../components/Skeletons';
import api from '../lib/api';

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const techFilters = ['all', 'React', 'Rust', 'Go', 'Python', 'TypeScript'];

  useEffect(() => {
    fetchTrending();
  }, []);

  const fetchTrending = async () => {
    try {
      const [projectsRes, usersRes] = await Promise.all([
        api.get('/posts/search?q='),
        api.get('/users/search?q=dev'),
      ]);
      setProjects(projectsRes.data);
      setUsers(usersRes.data.slice(0, 3));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e?.preventDefault();
    if (!searchQuery.trim()) return fetchTrending();

    setLoading(true);
    try {
      const [projectsRes, usersRes] = await Promise.all([
        api.get(`/posts/search?q=${searchQuery}`),
        api.get(`/users/search?q=${searchQuery}`),
      ]);
      setProjects(projectsRes.data);
      setUsers(usersRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filterByStack = async (stack) => {
    setActiveFilter(stack);
    setLoading(true);
    try {
      const url = stack === 'all' ? '/posts/search?q=' : `/posts/search?stack=${stack}`;
      const { data } = await api.get(url);
      setProjects(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto pb-20 md:pb-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display text-xl font-bold text-white mb-1">Explore & Discover</h1>
        <p className="text-xs font-mono text-on-surface-variant">// find projects, collaborators, and ideas</p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="mb-5">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects, users, or tech stacks..."
            className="input-field pl-9 pr-4"
          />
        </div>
      </form>

      {/* Stack filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1 scrollbar-hide">
        {techFilters.map(filter => (
          <button
            key={filter}
            onClick={() => filterByStack(filter)}
            className={`text-xs font-mono px-3 py-1.5 rounded-sm whitespace-nowrap transition-all duration-200 ${
              activeFilter === filter
                ? 'bg-primary text-primary-on'
                : 'bg-surface-container-highest text-on-surface-variant hover:text-white'
            }`}
          >
            {filter === 'all' ? 'All_Stacks' : filter}
          </button>
        ))}
      </div>

      {/* Trending Ops section */}
      <div className="mb-6">
        <h2 className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <TrendingUp size={13} /> Trending_Ops
        </h2>
        <p className="text-[10px] text-on-surface-variant/50 mb-3 font-mono">// High activity projects seeking collaborators</p>
      </div>

      {/* Projects grid */}
      <div className="space-y-4 mb-8">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)
        ) : (
          projects.map(post => (
            <PostCard key={post._id} post={post} />
          ))
        )}
        {!loading && projects.length === 0 && (
          <div className="text-center py-8">
            <Terminal size={32} className="mx-auto text-outline mb-2" />
            <p className="font-mono text-sm text-on-surface-variant">No results found.</p>
          </div>
        )}
      </div>

      {/* Elite Contributors */}
      {users.length > 0 && (
        <div>
          <h2 className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Users size={13} /> Elite_Contributors
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {users.map(u => (
              <Link
                key={u._id}
                to={`/profile/${u.username}`}
                className="bg-surface-container-high rounded-md p-3 hover:bg-surface-bright transition-colors group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <UserAvatar user={u} size="md" />
                  <div>
                    <p className="font-mono text-sm text-white group-hover:text-primary transition-colors">{u.username}</p>
                    <p className="text-xs text-on-surface-variant">{u.role}</p>
                  </div>
                </div>
                {u.techStack?.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {u.techStack.slice(0, 3).map(t => (
                      <span key={t} className="tech-tag text-[9px]">{t}</span>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

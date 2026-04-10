import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, X, Rocket, Users, Code } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';

export default function CreatePost() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    title: '',
    description: '',
    type: 'project',
    techStack: [],
    githubUrl: '',
    commitDensity: 'medium',
    rolesOpen: [],
  });

  const [techInput, setTechInput] = useState('');
  const [roleInput, setRoleInput] = useState({ title: '', description: '' });

  const addTech = () => {
    if (techInput.trim() && !form.techStack.includes(techInput.trim())) {
      setForm(prev => ({ ...prev, techStack: [...prev.techStack, techInput.trim()] }));
      setTechInput('');
    }
  };

  const removeTech = (tech) => {
    setForm(prev => ({ ...prev, techStack: prev.techStack.filter(t => t !== tech) }));
  };

  const addRole = () => {
    if (roleInput.title.trim()) {
      setForm(prev => ({ ...prev, rolesOpen: [...prev.rolesOpen, { ...roleInput }] }));
      setRoleInput({ title: '', description: '' });
    }
  };

  const removeRole = (idx) => {
    setForm(prev => ({ ...prev, rolesOpen: prev.rolesOpen.filter((_, i) => i !== idx) }));
  };

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.description.trim()) {
      setError('Title and description are required');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await api.post('/posts', form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto pb-20 md:pb-6">
      <h1 className="font-display text-xl font-bold text-white mb-1">Initialize New Project</h1>
      <p className="text-xs font-mono text-on-surface-variant mb-6">// configure your project for launch</p>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-6">
        {[1, 2, 3].map(s => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-sm flex items-center justify-center font-mono text-xs transition-all ${
              step >= s ? 'bg-primary text-primary-on' : 'bg-surface-container-highest text-on-surface-variant'
            }`}>
              {s}
            </div>
            {s < 3 && <div className={`w-8 h-0.5 ${step > s ? 'bg-primary' : 'bg-outline-variant/30'}`} />}
          </div>
        ))}
      </div>

      {/* Step 1: Metadata */}
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <h2 className="text-sm font-mono text-white flex items-center gap-2">
            <Code size={16} /> Project Metadata
          </h2>

          <div>
            <label className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider block mb-1.5">Post Type</label>
            <div className="flex gap-2">
              {['project', 'til', 'showcase'].map(type => (
                <button
                  key={type}
                  onClick={() => setForm(prev => ({ ...prev, type }))}
                  className={`text-xs font-mono px-3 py-1.5 rounded-sm transition-all ${
                    form.type === type ? 'bg-primary text-primary-on' : 'bg-surface-container-highest text-on-surface-variant'
                  }`}
                >
                  {type.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider block mb-1.5">Title</label>
            <input
              value={form.title}
              onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
              className="input-field font-mono"
              placeholder="MY_COOL_PROJECT"
            />
          </div>

          <div>
            <label className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider block mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
              className="input-field min-h-[100px] resize-y"
              placeholder="Describe your project or TIL..."
              rows={4}
            />
          </div>

          <div>
            <label className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider block mb-1.5">GitHub URL</label>
            <input
              value={form.githubUrl}
              onChange={(e) => setForm(prev => ({ ...prev, githubUrl: e.target.value }))}
              className="input-field"
              placeholder="https://github.com/..."
            />
          </div>

          <button onClick={() => setStep(2)} className="btn-primary font-mono text-xs">
            Next: System Architecture →
          </button>
        </motion.div>
      )}

      {/* Step 2: Tech & Architecture */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <h2 className="text-sm font-mono text-white flex items-center gap-2">
            <Rocket size={16} /> System Architecture
          </h2>

          <div>
            <label className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider block mb-1.5">Tech Stack</label>
            <div className="flex gap-2">
              <input
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTech())}
                className="input-field flex-1"
                placeholder="React, Rust, etc."
              />
              <button onClick={addTech} className="btn-ghost px-3">
                <Plus size={16} />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {form.techStack.map(tech => (
                <span key={tech} className="tech-tag flex items-center gap-1">
                  {tech}
                  <button onClick={() => removeTech(tech)} className="hover:text-error">
                    <X size={10} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-mono text-on-surface-variant uppercase tracking-wider block mb-1.5">Commit Density</label>
            <div className="flex gap-2">
              {['low', 'medium', 'high', 'critical'].map(d => (
                <button
                  key={d}
                  onClick={() => setForm(prev => ({ ...prev, commitDensity: d }))}
                  className={`text-xs font-mono px-3 py-1.5 rounded-sm transition-all ${
                    form.commitDensity === d ? 'bg-primary text-primary-on' : 'bg-surface-container-highest text-on-surface-variant'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={() => setStep(1)} className="btn-ghost font-mono text-xs">← Back</button>
            <button onClick={() => setStep(3)} className="btn-primary font-mono text-xs">
              Next: Personnel →
            </button>
          </div>
        </motion.div>
      )}

      {/* Step 3: Roles */}
      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <h2 className="text-sm font-mono text-white flex items-center gap-2">
            <Users size={16} /> Personnel Requirements
          </h2>

          <p className="text-xs text-on-surface-variant/60 font-mono">
            Collaborative teams are 40% more likely to succeed when project goals are defined in under 200 words. Keep it concise and technical.
          </p>

          <div className="space-y-2">
            <input
              value={roleInput.title}
              onChange={(e) => setRoleInput(prev => ({ ...prev, title: e.target.value }))}
              className="input-field font-mono"
              placeholder="Role title (e.g. Frontend_Engineer)"
            />
            <input
              value={roleInput.description}
              onChange={(e) => setRoleInput(prev => ({ ...prev, description: e.target.value }))}
              className="input-field"
              placeholder="Brief description of responsibilities"
            />
            <button onClick={addRole} className="btn-ghost text-xs font-mono">
              <Plus size={14} className="inline mr-1" /> Add Role
            </button>
          </div>

          {form.rolesOpen.length > 0 && (
            <div className="space-y-2">
              {form.rolesOpen.map((role, i) => (
                <div key={i} className="flex items-center justify-between bg-surface-container-highest rounded-sm p-2">
                  <div>
                    <span className="font-mono text-xs text-secondary">{role.title}</span>
                    {role.description && <span className="text-xs text-on-surface-variant ml-2">— {role.description}</span>}
                  </div>
                  <button onClick={() => removeRole(i)} className="text-error/60 hover:text-error">
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {error && (
            <div className="text-error text-xs font-mono bg-error/10 px-3 py-2 rounded-sm">{error}</div>
          )}

          <div className="flex gap-2">
            <button onClick={() => setStep(2)} className="btn-ghost font-mono text-xs">← Back</button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="btn-primary font-mono text-xs flex items-center gap-2"
            >
              {submitting ? (
                <div className="w-4 h-4 border-2 border-primary-on/30 border-t-primary-on rounded-full animate-spin" />
              ) : (
                <>Launch Project <Rocket size={14} /></>
              )}
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

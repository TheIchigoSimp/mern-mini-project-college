import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    enum: ['project', 'til', 'showcase'],
    default: 'project',
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  techStack: [{
    type: String,
    trim: true,
  }],
  githubUrl: {
    type: String,
    default: '',
  },
  image: {
    type: String,
    default: '',
  },
  rolesOpen: [{
    title: String,
    description: String,
  }],
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  commitDensity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium',
  },
  comments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comment',
  }],
}, { timestamps: true });

postSchema.index({ techStack: 1 });
postSchema.index({ createdAt: -1 });

export default mongoose.model('Post', postSchema);

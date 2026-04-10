import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Post from './models/Post.js';
import Comment from './models/Comment.js';
import Notification from './models/Notification.js';

dotenv.config();

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB for seeding...');

  // clear existing
  await User.deleteMany({});
  await Post.deleteMany({});
  await Comment.deleteMany({});
  await Notification.deleteMany({});

  // create users
  const users = await User.create([
    {
      username: 'dev_alias',
      email: 'dev@codecollab.io',
      password: 'password123',
      displayName: 'Dev Alias',
      bio: 'Fullstack Student architecting scalable systems. Obsessed with Rust, distributed databases, and pixel-perfect UI performance.',
      role: 'Fullstack Student',
      techStack: ['React', 'Node.js', 'Rust', 'MongoDB', 'TypeScript'],
      githubUrl: 'https://github.com/dev_alias',
      profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dev_alias',
      streak: 14,
    },
    {
      username: 'flux_capacitor',
      email: 'flux@codecollab.io',
      password: 'password123',
      displayName: 'Flux Capacitor',
      bio: 'Rust systems programmer. Building the next generation of memory-safe infrastructure.',
      role: 'Rust Architect',
      techStack: ['Rust', 'WebAssembly', 'C++', 'Linux'],
      githubUrl: 'https://github.com/flux_capacitor',
      profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=flux',
      streak: 42,
    },
    {
      username: 'pixel_pioneer',
      email: 'pixel@codecollab.io',
      password: 'password123',
      displayName: 'Pixel Pioneer',
      bio: 'UI/UX Designer who codes. Crafting beautiful interfaces with Figma and React.',
      role: 'UI/UX Designer',
      techStack: ['Figma', 'React', 'Tailwind CSS', 'Framer Motion'],
      githubUrl: 'https://github.com/pixel_pioneer',
      profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pixel',
      streak: 7,
    },
    {
      username: 'cyber_nina',
      email: 'nina@codecollab.io',
      password: 'password123',
      displayName: 'Cyber Nina',
      bio: 'Security researcher and CTF player. Breaking things to build them better.',
      role: 'Security Researcher',
      techStack: ['Python', 'Go', 'Kubernetes', 'Docker'],
      githubUrl: 'https://github.com/cyber_nina',
      profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nina',
      streak: 21,
    },
    {
      username: 'quantum_dev',
      email: 'quantum@codecollab.io',
      password: 'password123',
      displayName: 'Quantum Dev',
      bio: 'ML engineer exploring the intersection of quantum computing and deep learning.',
      role: 'ML Engineer',
      techStack: ['Python', 'PyTorch', 'TensorFlow', 'Qiskit'],
      githubUrl: 'https://github.com/quantum_dev',
      profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=quantum',
      streak: 33,
    },
  ]);

  // set up follows
  users[0].following = [users[1]._id, users[2]._id, users[3]._id];
  users[0].followers = [users[1]._id, users[4]._id];
  users[1].following = [users[0]._id];
  users[1].followers = [users[0]._id, users[2]._id];
  users[2].following = [users[0]._id, users[1]._id];
  users[2].followers = [users[0]._id];
  users[3].followers = [users[0]._id];
  users[4].following = [users[0]._id];

  await Promise.all(users.map(u => u.save()));

  // create posts
  const posts = await Post.create([
    {
      author: users[0]._id,
      type: 'project',
      title: 'NEURAL_NET_VISUALIZER',
      description: 'Interactive 3D visualization tool for deep learning architectures using Three.js and PyTorch bindings. Renders complex neural network topologies in real-time with interactive layer inspection.',
      techStack: ['Three.js', 'PyTorch', 'React', 'WebGL'],
      githubUrl: 'https://github.com/dev_alias/neural-net-viz',
      commitDensity: 'high',
      rolesOpen: [
        { title: 'Frontend_Engineer', description: 'WebGL shader optimization' },
        { title: 'ML_Engineer', description: 'PyTorch model parsing' },
      ],
    },
    {
      author: users[0]._id,
      type: 'til',
      title: 'Object.freeze() vs Object.seal()',
      description: 'The difference between `Object.freeze()` and `Object.seal()` in JS is that freezing makes everything read-only, while sealing just prevents adding/removing props but lets you edit existing ones. Spent 2 hours debugging this in production lol.',
      techStack: ['JavaScript'],
      commitDensity: 'low',
    },
    {
      author: users[1]._id,
      type: 'project',
      title: 'KERNEL_SCHEDULER_RUST',
      description: 'Experimental preemptive task scheduler implemented in pure Rust for educational microkernels. Features priority-based scheduling, context switching, and memory-safe interrupt handling.',
      techStack: ['Rust', 'Assembly', 'QEMU'],
      githubUrl: 'https://github.com/flux_capacitor/kernel-scheduler',
      commitDensity: 'critical',
      rolesOpen: [
        { title: 'Systems_Dev', description: 'Low-level memory management' },
      ],
    },
    {
      author: users[2]._id,
      type: 'project',
      title: 'Aether_Design_System',
      description: 'A brutalist component library built for developer-centric SaaS products. No fluff, just clean primitives with JetBrains Mono typography and neon accents.',
      techStack: ['React', 'Tailwind CSS', 'Storybook', 'Figma'],
      githubUrl: 'https://github.com/pixel_pioneer/aether-ds',
      commitDensity: 'medium',
    },
    {
      author: users[3]._id,
      type: 'project',
      title: 'CYBER_WATCHDOG_2.0',
      description: 'Decentralized threat intelligence platform built for sub-second latency and cross-chain auditing. Monitors smart contract vulnerabilities across EVM-compatible chains.',
      techStack: ['Go', 'Solidity', 'Docker', 'Grafana'],
      githubUrl: 'https://github.com/cyber_nina/cyber-watchdog',
      commitDensity: 'high',
      rolesOpen: [
        { title: 'Backend_Developer', description: 'Go microservices' },
        { title: 'DevOps_Architect', description: 'K8s cluster management' },
      ],
    },
    {
      author: users[4]._id,
      type: 'project',
      title: 'Quantum_Grid',
      description: 'Simulating particle physics in real-time within a canvas-based grid engine. Uses WebAssembly for computation-heavy physics calculations.',
      techStack: ['Rust', 'WebAssembly', 'Canvas API', 'TypeScript'],
      githubUrl: 'https://github.com/quantum_dev/quantum-grid',
      commitDensity: 'medium',
    },
    {
      author: users[2]._id,
      type: 'project',
      title: 'Neural_Synth_UI',
      description: 'Generative UI framework that adapts layout based on user cognitive load and mouse trajectory. Uses eye-tracking heuristics to optimize component placement.',
      techStack: ['React', 'TensorFlow.js', 'Next.js'],
      githubUrl: 'https://github.com/pixel_pioneer/neural-synth-ui',
      commitDensity: 'high',
    },
    {
      author: users[0]._id,
      type: 'project',
      title: 'Neutron_OS',
      description: 'An experimental micro-kernel written in Rust for low-latency edge computing. Features a custom scheduler and zero-copy networking stack.',
      techStack: ['Rust', 'Assembly', 'Networking'],
      githubUrl: 'https://github.com/dev_alias/neutron-os',
      commitDensity: 'critical',
    },
    {
      author: users[4]._id,
      type: 'til',
      title: 'Cache Locality in Rust ECS',
      description: 'Optimizing memory layout for cache locality in data-oriented design can lead to 10x performance gains in Rust ECS. Struct-of-Arrays beats Array-of-Structs every time for iteration-heavy workloads.',
      techStack: ['Rust', 'ECS'],
      commitDensity: 'low',
    },
    {
      author: users[3]._id,
      type: 'project',
      title: 'Hyper-Storage-S3',
      description: 'Optimized caching layer for heavy asset distribution across edge nodes. Reduces CDN costs by 40% through intelligent prefetching algorithms.',
      techStack: ['Go', 'Redis', 'AWS S3', 'CloudFlare'],
      githubUrl: 'https://github.com/cyber_nina/hyper-storage',
      commitDensity: 'medium',
    },
  ]);

  // add some likes
  posts[0].likes = [users[1]._id, users[2]._id, users[3]._id, users[4]._id];
  posts[1].likes = [users[2]._id, users[4]._id];
  posts[2].likes = [users[0]._id, users[3]._id, users[4]._id];
  posts[3].likes = [users[0]._id, users[1]._id];
  posts[4].likes = [users[0]._id, users[1]._id, users[4]._id];
  posts[5].likes = [users[0]._id, users[2]._id];
  posts[7].likes = [users[1]._id, users[2]._id, users[3]._id];

  // create comments
  const comments = await Comment.create([
    {
      post: posts[0]._id,
      author: users[1]._id,
      text: 'The Three.js integration is clean. Have you considered using instanced rendering for large networks?',
    },
    {
      post: posts[0]._id,
      author: users[2]._id,
      text: 'Would love to help with the UI layer. DM me about the Frontend_Engineer role!',
    },
    {
      post: posts[2]._id,
      author: users[0]._id,
      text: 'The context switching implementation is elegant. How are you handling FPU state saves?',
    },
    {
      post: posts[4]._id,
      author: users[4]._id,
      text: 'Cross-chain auditing is a massive problem. Interested in the Go microservices role.',
    },
    {
      post: posts[3]._id,
      author: users[0]._id,
      text: 'Finally a design system that gets developer UX. The JetBrains Mono choice is perfect.',
    },
    {
      post: posts[7]._id,
      author: users[1]._id,
      text: 'Zero-copy networking in Rust is the future. What latency numbers are you seeing?',
    },
  ]);

  // link comments to posts
  posts[0].comments = [comments[0]._id, comments[1]._id];
  posts[2].comments = [comments[2]._id];
  posts[4].comments = [comments[3]._id];
  posts[3].comments = [comments[4]._id];
  posts[7].comments = [comments[5]._id];

  await Promise.all(posts.map(p => p.save()));

  // create notifications
  await Notification.create([
    {
      recipient: users[0]._id,
      sender: users[3]._id,
      type: 'collab_request',
      post: posts[0]._id,
      message: 'wants to contribute to your "NEURAL_NET_VISUALIZER" repository',
    },
    {
      recipient: users[0]._id,
      sender: users[1]._id,
      type: 'comment',
      post: posts[0]._id,
      message: 'commented on "NEURAL_NET_VISUALIZER"',
    },
    {
      recipient: users[0]._id,
      sender: users[4]._id,
      type: 'like',
      post: posts[7]._id,
      message: 'liked your project "Neutron_OS"',
    },
    {
      recipient: users[0]._id,
      sender: users[2]._id,
      type: 'follow',
      message: 'started following you',
    },
    {
      recipient: users[0]._id,
      sender: users[4]._id,
      type: 'system',
      message: 'Your GitHub activity was successfully synced to CodeCollab',
    },
  ]);

  console.log('Seeding complete!');
  console.log(`Created ${users.length} users, ${posts.length} posts, ${comments.length} comments`);
  console.log('\nLogin credentials:');
  console.log('  Email: dev@codecollab.io');
  console.log('  Password: password123');
  process.exit(0);
};

seed().catch(err => {
  console.error(err);
  process.exit(1);
});

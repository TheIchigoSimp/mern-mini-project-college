import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

export const register = async (req, res) => {
  try {
    const { username, email, password, displayName } = req.body;

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      username,
      email,
      password,
      displayName: displayName || username,
    });

    res.status(201).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      displayName: user.displayName,
      token: generateToken(user._id),
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      displayName: user.displayName,
      profilePic: user.profilePic,
      bio: user.bio,
      role: user.role,
      techStack: user.techStack,
      token: generateToken(user._id),
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: err.message });
  }
};

export const getMe = async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate('followers', 'username displayName profilePic')
    .populate('following', 'username displayName profilePic');
  res.json(user);
};

export const updateProfile = async (req, res) => {
  try {
    const { displayName, bio, role, techStack, githubUrl, profilePic } = req.body;
    
    const user = await User.findById(req.user._id);
    if (displayName) user.displayName = displayName;
    if (bio !== undefined) user.bio = bio;
    if (role) user.role = role;
    if (techStack) user.techStack = techStack;
    if (githubUrl !== undefined) user.githubUrl = githubUrl;
    if (profilePic) user.profilePic = profilePic;

    await user.save();
    res.json(user);
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ message: err.message });
  }
};

import User from '../models/User.js';
import Post from '../models/Post.js';
import Notification from '../models/Notification.js';

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username })
      .populate('followers', 'username displayName profilePic')
      .populate('following', 'username displayName profilePic');

    if (!user) return res.status(404).json({ message: 'User not found' });

    const posts = await Post.find({ author: user._id })
      .populate('author', 'username displayName profilePic role')
      .sort({ createdAt: -1 });

    res.json({ user, posts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const followUser = async (req, res) => {
  try {
    if (req.user._id.toString() === req.params.id) {
      return res.status(400).json({ message: "Can't follow yourself lol" });
    }

    const targetUser = await User.findById(req.params.id);
    if (!targetUser) return res.status(404).json({ message: 'User not found' });

    const isFollowing = req.user.following.includes(req.params.id);

    if (isFollowing) {
      req.user.following = req.user.following.filter(id => id.toString() !== req.params.id);
      targetUser.followers = targetUser.followers.filter(id => id.toString() !== req.user._id.toString());
    } else {
      req.user.following.push(req.params.id);
      targetUser.followers.push(req.user._id);

      await Notification.create({
        recipient: targetUser._id,
        sender: req.user._id,
        type: 'follow',
        message: 'started following you',
      });
    }

    await req.user.save();
    await targetUser.save();

    res.json({ following: !isFollowing, followersCount: targetUser.followers.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const searchUsers = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);

    const users = await User.find({
      $or: [
        { username: { $regex: q, $options: 'i' } },
        { displayName: { $regex: q, $options: 'i' } },
        { techStack: { $in: [new RegExp(q, 'i')] } },
      ],
    })
      .select('username displayName profilePic role techStack bio')
      .limit(15);

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSuggestedUsers = async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user._id } })
      .select('username displayName profilePic role techStack')
      .limit(5);

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

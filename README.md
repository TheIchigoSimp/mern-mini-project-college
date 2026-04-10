# CodeCollab

A project-discovery and networking platform for student developers. Less formal than LinkedIn, more project-focused than Discord.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green) ![License](https://img.shields.io/badge/License-MIT-blue)

## About

CodeCollab lets student devs showcase "work-in-progress" projects, find specific collaborators (e.g., "Need a React dev for a hackathon project"), track learning streaks, and discover projects by tech stack.

### Features

- **Project Showcases** — Specialized posts with tech stack tags and open roles
- **TIL Feed** — "Today I Learned" updates with streak tracking
- **Skill Discovery** — Find users by their tech stack (MERN, Rust, etc.)
- **Collaboration Requests** — Dedicated flow for joining projects
- **Real-time Notifications** — Likes, comments, follows, and collab requests
- **Profile Sync** — Connect GitHub to mirror contributions

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Tailwind CSS 3, Framer Motion, Lucide Icons |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT (JSON Web Tokens), bcryptjs |
| Fonts | Space Grotesk, Inter, JetBrains Mono |

## Project Structure

```
codecollab/
├── src/                    # React frontend
│   ├── components/         # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── PostCard.jsx
│   │   ├── CommentSection.jsx
│   │   ├── UserAvatar.jsx
│   │   ├── RoleBadge.jsx
│   │   └── Skeletons.jsx
│   ├── pages/              # Page components
│   │   ├── HomeFeed.jsx
│   │   ├── Explore.jsx
│   │   ├── Profile.jsx
│   │   ├── CreatePost.jsx
│   │   ├── Notifications.jsx
│   │   ├── Settings.jsx
│   │   └── Login.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── lib/
│   │   ├── api.js
│   │   └── utils.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── server/                 # Express backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── postController.js
│   │   ├── userController.js
│   │   └── notificationController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   ├── Comment.js
│   │   └── Notification.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── posts.js
│   │   ├── users.js
│   │   └── notifications.js
│   ├── index.js
│   ├── seed.js
│   └── .env.example
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## Setup

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Installation

1. **Clone the repo**
   ```bash
   git clone https://github.com/yourusername/codecollab.git
   cd codecollab
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

4. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   ```

5. **Seed the database**
   ```bash
   npm run seed
   ```

6. **Start the backend**
   ```bash
   npm run dev
   ```

7. **Start the frontend** (in a new terminal)
   ```bash
   cd ..
   npm run dev
   ```

8. Open `http://localhost:5173` and login with:
   - **Email:** `dev@codecollab.io`
   - **Password:** `password123`

## API Endpoints

### Auth
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |
| PATCH | `/api/auth/me` | Update profile | Yes |

### Posts
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/posts/feed` | Get feed (paginated) | No |
| GET | `/api/posts/search` | Search posts | No |
| GET | `/api/posts/:id` | Get single post | No |
| POST | `/api/posts` | Create post | Yes |
| PATCH | `/api/posts/:id/like` | Toggle like | Yes |
| POST | `/api/posts/:id/comments` | Add comment | Yes |
| DELETE | `/api/posts/:id` | Delete post | Yes |

### Users
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/users/search` | Search users | No |
| GET | `/api/users/suggested` | Get suggested users | Yes |
| GET | `/api/users/:username` | Get user profile | No |
| PATCH | `/api/users/:id/follow` | Toggle follow | Yes |

### Notifications
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/notifications` | Get notifications | Yes |
| PATCH | `/api/notifications/read` | Mark all as read | Yes |

## Design System

Built following the **"Kinetic Schematic"** creative direction:

- **Dark mode first** — Surface #0e0e0e
- **Neon accents** — Primary #8EFF71, Secondary #00E3FD
- **Typography** — Space Grotesk (headlines), Inter (body), JetBrains Mono (code/data)
- **Brutalist precision** — Sharp corners (2-4px), no traditional borders
- **Tonal layering** — Depth via background color shifts, not shadows

## License

MIT

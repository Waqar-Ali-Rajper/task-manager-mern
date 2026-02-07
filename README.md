# 📝 Task Manager - MERN Stack

A beautiful, modern task management application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## ✨ Features

- 🔐 **User Authentication** - Secure JWT-based auth
- 📊 **Beautiful Dashboard** - Interactive charts and statistics
- ✅ **Task Management** - Create, read, update, delete tasks
- 🎨 **Modern UI** - Glass morphism design with smooth animations
- 📱 **Responsive** - Works on mobile, tablet, and desktop
- 🔍 **Search & Filter** - Find tasks quickly
- 🎯 **Priority Levels** - High, Medium, Low
- 📈 **Visual Analytics** - Bar charts, pie charts, progress tracking

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- Framer Motion (animations)
- Recharts (charts)
- Axios
- React Router

**Backend:**
- Node.js
- Express.js
- PostgreSQL (Supabase)
- Sequelize ORM
- JWT Authentication
- bcrypt

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account (or PostgreSQL database)

### Installation

1. **Clone the repository**
```bash
   git clone https://github.com/YOUR_USERNAME/task-manager-mern.git
   cd task-manager-mern
```

2. **Backend Setup**
```bash
   cd server
   npm install
```

   Create `.env` file in server folder:
```env
   PORT=5000
   DATABASE_URL=your_supabase_connection_string
   JWT_SECRET=your_secret_key
   NODE_ENV=development
```

3. **Frontend Setup**
```bash
   cd ../client
   npm install
```

4. **Run the Application**

   Terminal 1 (Backend):
```bash
   cd server
   npm run dev
```

   Terminal 2 (Frontend):
```bash
   cd client
   npm run dev
```

5. **Open in browser**
```
   http://localhost:5173
```

## 📸 Screenshots

![Dashboard](screenshots/dashboard.png)
![Tasks](screenshots/tasks.png)

## 🎯 Future Enhancements

- [ ] Email notifications
- [ ] Task categories/tags
- [ ] Team collaboration
- [ ] Dark/Light theme toggle
- [ ] Mobile app (React Native)

## 👨‍💻 Author

**Your Name**
- GitHub: [Waqar-Ali-Rajper](https://github.com/Waqar-Ali-Rajper)
- Portfolio: [yourportfolio.com](https://yourportfolio.com)

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Design inspiration from modern SaaS applications
- Icons by Lucide React
- Charts by Recharts
require("dotenv").config();

const express = require("express");
const session = require("express-session");
const cors = require("cors");
const { PORT } = require("./config/server-config");
const authRoutes = require("./router/auth/auth-route");
const teamRoutes = require("./router/teams/teams-route");
const taskRoutes = require("./router/tasks/tasks-route");
const userRoutes = require("./router/users/users-route");
const reminderRoutes = require("./router/reminders/reminders-route");
const sessionMiddleware = require("./config/session");
const errorHandler = require("./middlewares/errorhandling");

const app = express();

// Enable CORS with credentials
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());
app.use(sessionMiddleware());

app.use("/auth", authRoutes);
app.use("/teams", teamRoutes);
app.use("/tasks", taskRoutes);
app.use("/users", userRoutes);
app.use("/reminders", reminderRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// app.use(
//   session({
//     secret: process.env.SESSION_SECRET,
//     resave: false,
//     saveUninitialized: false,
//     cookie: { secure: false },
//   })
// );

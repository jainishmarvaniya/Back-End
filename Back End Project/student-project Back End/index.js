import express from "express";
import mongoose from "mongoose";
import routeProjectType from "./routes/projectType.route.js";
import routestaff from "./routes/staff.route.js";
import routeStudent from "./routes/student.route.js";
import routeprojectgroupmember from "./routes/projectgroupmember.route.js";
import projectgroup from "./routes/projectgroup.route.js";
import projectmeeting from "./routes/projectmeeting.route.js";
import ProjectMeetingAttendance from "./routes/projectmeetingattendance.route.js";
import routeDocument from "./routes/document.route.js";
import routeNotification from "./routes/notification.route.js";
import { authMiddleware } from "./middlewares/auth.middleware.js";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use(authMiddleware);

app.use("/projectType", routeProjectType);
app.use("/staff", routestaff);
app.use("/student",routeStudent);
app.use("/projectgroupmember",routeprojectgroupmember);
app.use("/projectgroup",projectgroup);
app.use("/projectmeeting", projectmeeting);
app.use("/projectmeetingattendance",ProjectMeetingAttendance);
app.use("/document", routeDocument);
app.use("/notification", routeNotification);

mongoose
  .connect(
    "mongodb+srv://jainish:jainish123@cluster0.gzopoft.mongodb.net/studentproject"
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

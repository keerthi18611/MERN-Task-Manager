"use strict";

var cors = require("cors");

var express = require("express");

var mongoose = require("mongoose");

var taskModel = require("./models/task.model");

console.log(taskModel);

var TaskService = require("./services/task.service");

var TaskServiceInstance = new TaskService();
console.log(TaskServiceInstance.find, TaskServiceInstance.create, TaskServiceInstance.update, TaskServiceInstance["delete"]);

var _require = require("./controllers/task.controller"),
    getTasks = _require.getTasks,
    createTask = _require.createTask,
    updateTask = _require.updateTask,
    deleteTask = _require.deleteTask;

console.log(getTasks, createTask, updateTask, deleteTask);

var taskRoutes = require("./routes/task.route");

var app = express();
var PORT = 8082;
var DB_URI = "mongodb://localhost:27017/task-manager";
mongoose.connect(DB_URI).then(function () {
  return console.log("DB Connected!");
})["catch"](function (error) {
  return console.log("Error in connecting DB", error);
});
app.use(cors());
app.use(express.json());
app.use("/tasks", taskRoutes);
app.listen(PORT, function () {
  console.log("Backend listening on Port ".concat(PORT, "!"));
});
//# sourceMappingURL=index.dev.js.map

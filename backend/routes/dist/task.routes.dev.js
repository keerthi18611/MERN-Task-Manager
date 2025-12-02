"use strict";

var _require = require("../controllers/task.controller"),
    getTasks = _require.getTasks,
    createTask = _require.createTask,
    updateTask = _require.updateTask,
    deleteTask = _require.deleteTask;

var router = require("express").Router();

router.get("/", getTasks);
router.post("/", createTask);
router.patch("/:id", updateTask);
router["delete"]("/:id", deleteTask);
module.exports = router;
//# sourceMappingURL=task.routes.dev.js.map

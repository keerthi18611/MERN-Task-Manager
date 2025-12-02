"use strict";

var _require = require("../controllers/task.controller"),
    getTasks = _require.getTasks,
    createTask = _require.createTask,
    updateTask = _require.updateTask,
    deleteTask = _require.deleteTask;

var upload = require("../config/multerConfig");

var router = require("express").Router();

router.get("/", getTasks);
router.post("/", upload.single("pdf"), createTask);
router.patch("/:id", updateTask);
router["delete"]("/:id", deleteTask);
module.exports = router;
//# sourceMappingURL=task.route.dev.js.map

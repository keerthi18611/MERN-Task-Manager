"use strict";

var TaskService = require("../services/task.service");

var TaskServiceInstance = new TaskService();

var getTasks = function getTasks(req, res) {
  var tasks;
  return regeneratorRuntime.async(function getTasks$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(TaskServiceInstance.find());

        case 3:
          tasks = _context.sent;
          res.status(200).json(tasks);
          _context.next = 10;
          break;

        case 7:
          _context.prev = 7;
          _context.t0 = _context["catch"](0);
          res.status(500).json({
            error: _context.t0.message
          });

        case 10:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 7]]);
};

var createTask = function createTask(req, res) {
  var _req$body, title, description, deadline, linkedFile, newTask;

  return regeneratorRuntime.async(function createTask$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _req$body = req.body, title = _req$body.title, description = _req$body.description, deadline = _req$body.deadline;
          linkedFile = req.linkedFile ? {
            data: req.file.buffer,
            contentType: req.file.mimetype
          } : null;
          _context2.next = 5;
          return regeneratorRuntime.awrap(TaskServiceInstance.create({
            title: title,
            description: description,
            deadline: deadline,
            linkedFile: linkedFile
          }));

        case 5:
          newTask = _context2.sent;
          res.status(201).json(newTask);
          _context2.next = 12;
          break;

        case 9:
          _context2.prev = 9;
          _context2.t0 = _context2["catch"](0);
          res.status(500).json({
            error: _context2.t0.message
          });

        case 12:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[0, 9]]);
};

var updateTask = function updateTask(req, res) {
  var id, result;
  return regeneratorRuntime.async(function updateTask$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          id = req.params.id;
          _context3.next = 4;
          return regeneratorRuntime.awrap(TaskServiceInstance.update(id, req.body));

        case 4:
          result = _context3.sent;
          res.status(200).json(result);
          _context3.next = 11;
          break;

        case 8:
          _context3.prev = 8;
          _context3.t0 = _context3["catch"](0);
          res.status(500).json({
            error: _context3.t0.message
          });

        case 11:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 8]]);
};

var deleteTask = function deleteTask(req, res) {
  var id, result;
  return regeneratorRuntime.async(function deleteTask$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          id = req.params.id;
          _context4.next = 4;
          return regeneratorRuntime.awrap(TaskServiceInstance["delete"](id));

        case 4:
          result = _context4.sent;
          res.status(204).send(result);
          _context4.next = 11;
          break;

        case 8:
          _context4.prev = 8;
          _context4.t0 = _context4["catch"](0);
          res.status(500).json({
            error: _context4.t0.message
          });

        case 11:
        case "end":
          return _context4.stop();
      }
    }
  }, null, null, [[0, 8]]);
};

module.exports = {
  getTasks: getTasks,
  createTask: createTask,
  updateTask: updateTask,
  deleteTask: deleteTask
};
//# sourceMappingURL=task.controller.dev.js.map

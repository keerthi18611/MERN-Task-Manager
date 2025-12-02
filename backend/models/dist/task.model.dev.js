"use strict";

var mongoose = require("mongoose");

var taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  status: {
    type: String,
    "enum": ["TODO", "DONE"],
    "default": "TODO"
  },
  linkedFile: {
    data: Buffer,
    contentType: String
  },
  deadline: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});
var taskModel = mongoose.model("Task", taskSchema);
module.exports = taskModel;
//# sourceMappingURL=task.model.dev.js.map

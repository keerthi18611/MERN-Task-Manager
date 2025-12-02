"use strict";

var multer = require("multer"); // Configure Multer to store files in memory


var storage = multer.memoryStorage();
var upload = multer({
  storage: storage
});
module.exports = upload;
//# sourceMappingURL=multerConfig.dev.js.map

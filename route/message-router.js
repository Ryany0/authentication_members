const messageRouter = require("express").Router();
const messageController = require("../controller/message-controller");

messageRouter.post("/", messageController.postMessage);
messageRouter.post("/delete-message", messageController.deleteMessage);

module.exports = messageRouter;
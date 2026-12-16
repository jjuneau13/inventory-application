const { Router } = require("express");
const itemController = require("../controllers/itemController");
const itemRouter = Router();

itemRouter.get("/new", itemController.newItemGet);
itemRouter.get("/{:brand}", itemController.allItemsGet);
itemRouter.post("/new", itemController.newItemPost);

module.exports = itemRouter;

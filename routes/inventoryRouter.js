const { Router } = require("express");
const itemController = require("../controllers/itemController");
const itemRouter = Router();

itemRouter.get("/new", itemController.newItemGet);
itemRouter.get("/", itemController.allItemsGet);
itemRouter.get("/edit/:id", itemController.editItemGet);
itemRouter.post("/edit/:id", itemController.editItemPost);
itemRouter.post("/new", itemController.newItemPost);

module.exports = itemRouter;

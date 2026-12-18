const { Router } = require("express");
const itemController = require("../controllers/itemController");
const itemRouter = Router();

itemRouter.get("/new", itemController.newItemGet);
itemRouter.get("/", itemController.allItemsGet);
itemRouter.get("/edit/:id", itemController.editItemGet);
itemRouter.post("/edit-brand/:id", itemController.editBrandsPost);
itemRouter.post("/delete-brand/:id", itemController.deleteBrandPost);
itemRouter.post("/edit/:id", itemController.editItemPost);
itemRouter.post("/new", itemController.newItemPost);
itemRouter.post("/delete/:id", itemController.deleteItem);
itemRouter.post("/addBrand", itemController.addBrandPost);

module.exports = itemRouter;

const db = require("../db/queries");
const { body, matchedData, validationResult } = require("express-validator");

const validator = [body("title").trim().isLength({ min: 1, max: 30 })];

async function allItemsGet(req, res) {
  const { brand } = req.query;
  const items = await db.getItems([brand]);
  const allBrands = await db.getBrands();
  res.render("items", { items, allBrands });
}

async function newItemGet(req, res) {
  const brands = await db.getBrands();
  res.render("new", { edit: false, brands });
}

async function newItemPost(req, res) {
  const item = req.body;
  if (item.brand == "other") {
    item.brand = item.newBrand;
  }
  await db.addItem(item);
  res.redirect("/");
}

async function editItemGet(req, res) {
  const { id } = req.params;
  const item = await db.getEditItem(id);
  const brands = await db.getBrands();
  res.render("new", { edit: true, item: item[0], brands });
}

async function editItemPost(req, res) {
  const { id } = req.params;
  const item = req.body;
  if (item.brand == "other") {
    item.brand = item.newBrand;
  }
  await db.postEditItem(id, item);
  res.redirect("/");
}

async function deleteItem(req, res) {
  const { id } = req.params;
  await db.postDeleteItem(id);
  res.redirect("/");
}

async function editBrandsPost(req, res) {
  const { id } = req.params;
  const { name } = req.body;
  await db.editBrand(id, name);
  res.redirect("/");
}

async function deleteBrandPost(req, res) {
  const { id } = req.params;
  await db.deleteBrand(id);
  res.redirect("/");
}

async function addBrandPost(req, res) {
  const { newBrand } = req.body;
  await db.addBrand(newBrand);
  res.redirect("/");
}

module.exports = {
  allItemsGet,
  newItemGet,
  newItemPost,
  editItemGet,
  editItemPost,
  deleteItem,
  editBrandsPost,
  deleteBrandPost,
  addBrandPost,
};

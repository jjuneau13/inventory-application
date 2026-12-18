const db = require("../db/queries");
const { body, matchedData, validationResult } = require("express-validator");

const validator = [body("title").trim().isLength({ min: 1, max: 30 })];

async function allItemsGet(req, res) {
  const { brand } = req.query;
  const items = await db.getItems([brand]);
  const allBrands = await db.getBrands();
  const brands = [...new Set(allBrands.map((i) => i.brand))];
  res.render("items", { items, brands });
}

async function newItemGet(req, res) {
  const brands = await db.getBrands();
  res.render("new", { edit: false, brands });
}

async function newItemPost(req, res) {
  const item = req.body;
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
  await db.postEditItem(id, item);
  res.redirect("/");
}

module.exports = {
  allItemsGet,
  newItemGet,
  newItemPost,
  editItemGet,
  editItemPost,
};

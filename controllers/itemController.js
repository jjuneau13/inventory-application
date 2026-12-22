const db = require("../db/queries");
const { body, matchedData, validationResult } = require("express-validator");

const validator = [
  body("title")
    .trim()
    .isLength({ min: 1, max: 30 })
    .withMessage("Title must be between 1 and 30 characters"),
  body("description")
    .trim()
    .optional()
    .isLength({ max: 255 })
    .withMessage("Must be less than 255 characters"),
  body("price")
    .trim()
    .isFloat({ min: 0, max: 1000 })
    .withMessage("Must be between $0 and $1000"),
  body("quantity")
    .trim()
    .isInt({ min: 0 })
    .withMessage("Must not be negative quantity"),
  body("brand").trim().optional(),
  body("newBrand").trim().optional(),
];

async function allItemsGet(req, res) {
  const { brand } = req.query;
  const items = await db.getItems([brand]);
  const allBrands = await db.getBrands();
  res.render("items", { items, allBrands });
}

async function newItemGet(req, res) {
  const brands = await db.getBrands();
  res.render("new", { edit: false, brands, item: false });
}

const newItemPost = [
  validator,
  async (req, res) => {
    const errors = validationResult(req);
    const brands = await db.getBrands();
    if (!errors.isEmpty()) {
      const item = req.body;
      return res
        .status(400)
        .render("new", { edit: false, brands, item, errors: errors.array() });
    }
    const item = matchedData(req);
    if (item.brand == "other") {
      item.brand = item.newBrand;
    }
    try {
      await db.addItem(item);
      res.redirect("/");
    } catch (error) {
      res.render("new", {
        edit: false,
        brands,
        item,
        errors: [{ msg: "Cannot use same name as another ball" }],
      });
    }
  },
];

async function editItemGet(req, res) {
  const { id } = req.params;
  const item = await db.getEditItem(id);
  const brands = await db.getBrands();
  res.render("new", { edit: true, item: item[0], brands });
}

const editItemPost = [
  validator,
  async (req, res) => {
    const errors = validationResult(req);
    const brands = await db.getBrands();
    if (!errors.isEmpty()) {
      const item = req.body;
      return res
        .status(400)
        .render("new", { edit: true, brands, item, errors: errors.array() });
    }
    const { id } = req.params;
    const item = matchedData(req);
    if (item.brand == "other") {
      item.brand = item.newBrand;
    }
    try {
      await db.postEditItem(id, item);
      res.redirect("/");
    } catch (error) {
      res.render("new", {
        edit: true,
        brands,
        item,
        errors: [{ msg: "Cannot use same name as another ball" }],
      });
    }
  },
];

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

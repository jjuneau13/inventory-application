const pool = require("./pool");

async function addItem(item) {
  await addBrand(item.brand);
  await pool.query(
    "INSERT INTO items(title, description, price, quantity, brandid) VALUES($1, $2, $3, $4, (SELECT id FROM brand WHERE LOWER(brand) = $5))",
    [
      item.title,
      item.description,
      item.price,
      item.quantity,
      item.brand && item.brand.toLowerCase(),
    ],
  );
}

async function addBrand(brand) {
  if (!brand) return;
  const current = await pool.query(
    "SELECT brand FROM brand WHERE LOWER(brand.brand) = $1",
    [brand.toLowerCase()],
  );
  if (current.rowCount == 0) {
    await pool.query(
      "INSERT INTO brand (brand) VALUES ($1) ON CONFLICT (brand) DO NOTHING",
      [brand],
    );
  }
}

async function getBrands() {
  const brands = await pool.query("SELECT brand, id FROM brand");
  return brands.rows;
}

async function getItems(brand = null) {
  const items =
    brand[0] != undefined
      ? await pool.query(
          "SELECT items.id, title, description, price, quantity, brand FROM items LEFT JOIN brand ON (items.brandid = brand.id) WHERE brand = ANY($1)",
          [brand],
        )
      : await pool.query(
          "SELECT items.id, title, description, price, quantity, brand FROM items LEFT JOIN brand ON (items.brandid = brand.id)",
        );
  return items.rows;
}

async function getEditItem(id) {
  const item = await pool.query(
    "SELECT items.id, title, description, price, quantity, brand FROM items LEFT JOIN brand ON (items.brandid = brand.id) WHERE items.id = $1",
    [id],
  );
  return item.rows;
}

async function postEditItem(id, item) {
  await addBrand(item.brand);
  await pool.query(
    "UPDATE items SET title = $1, description = $2, price = $3, quantity = $4, brandid = (SELECT id FROM brand WHERE LOWER(brand) = $5) WHERE items.id = $6",
    [
      item.title,
      item.description,
      item.price,
      item.quantity,
      item.brand && item.brand.toLowerCase(),
      id,
    ],
  );
}

async function postDeleteItem(id) {
  await pool.query("DELETE FROM items WHERE id = $1", [id]);
}

async function editBrand(id, name) {
  await pool.query("UPDATE brand SET brand = $1 WHERE id = $2", [name, id]);
}

async function deleteBrand(id) {
  await pool.query("DELETE FROM brand WHERE id = $1", [id]);
}

module.exports = {
  addItem,
  getItems,
  getBrands,
  getEditItem,
  postEditItem,
  postDeleteItem,
  addBrand,
  editBrand,
  deleteBrand,
};

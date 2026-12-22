const express = require("express");
const app = express();
const path = require("node:path");
const inventoryRouter = require("./routes/inventoryRouter");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.use(express.urlencoded({ extended: true }));
app.use("/", inventoryRouter);

const port = process.env.PORT || 3000;
app.listen(port, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Listening on port: ${port}`);
});

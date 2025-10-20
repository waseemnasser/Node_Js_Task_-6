require("dotenv").config();

const express = require("express");
const app = express();

const morgan = require("morgan");

app.use(morgan("dev"))
app.use(express.json())

app.use("/api/v1/products", require("./routes/product.routes"));

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is runing successfully on http://localhost:${PORT}`);
});
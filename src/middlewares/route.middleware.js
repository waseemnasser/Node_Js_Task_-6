const productStore = require("../models/product");

const checkProduct = (req, res, next) => {
    try {
        const { id } = req.params;

        const product = productStore.find(e => e.id == id);

        if (!product) {
            return res.status(400).json({
                message: "Not Found",
                data: null
            })
        }

        req.product = product;
        next();
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

module.exports = checkProduct;
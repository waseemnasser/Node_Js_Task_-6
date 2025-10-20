let products = require("../models/product.js");

class ProductController {
    getAll(req, res) {
        try {
            return res.status(200).json({
                message: "Done",
                data: products
            })
        }
        catch (error) {
            return res.status(500).json({ message: error.message })
        }
    };
    getById(req, res) {
        try {
            const product = req.product;

            return res.status(200).json({
                message: "Done",
                data: product
            })
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }
    add(req, res) {
        try {
            const { id, name, price, category, deccription } = req.body;

            if (!name || !price || !category || !deccription) {
                return res.status(400).json({
                    message: "All these `name, price, category, deccription` is required",
                    data: null
                })
            }

            const randomId = new Date().getTime();

            products.push({
                id: randomId,
                name,
                price,
                category,
                deccription
            })

            return res.status(200).json({
                message: "Done",
                data: products
            })
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }
    update(req, res) {
        try {
            const product = req.product;

            const { id, name, price, category, deccription } = req.body;

            if (!name || !price || !category || !deccription) {
                return res.status(400).json({
                    message: "All these `name, price, category, deccription` is required",
                    data: null
                })
            }

            product.name = name
            product.price = price
            product.category = category
            product.deccription = deccription

            return res.status(200).json({
                message: "Done",
                data: product
            })
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }
    remove(req, res) {
        try {
            const { id } = req.params;

            products = products.filter(e => e.id != id);

            return res.status(200).json({
                message: "Done",
                data: null
            })
        } catch (error) {
            return res.status(500).json({ message: error.message })
        }
    }
}
module.exports = new ProductController();

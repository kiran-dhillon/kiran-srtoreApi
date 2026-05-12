const Product = require('../models/Product');
const { success, fail } = require('../utils/response');

exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    return success(res, 201, 'Product created successfully', product);
  } catch (error) { next(error); }
};

exports.getProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return success(res, 200, 'Products fetched successfully', products);
  } catch (error) { next(error); }
};

exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return fail(res, 404, 'Product not found');
    return success(res, 200, 'Product fetched successfully', product);
  } catch (error) { next(error); }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) return fail(res, 404, 'Product not found');
    return success(res, 200, 'Product updated successfully', product);
  } catch (error) { next(error); }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return fail(res, 404, 'Product not found');
    return success(res, 200, 'Product deleted successfully', product);
  } catch (error) { next(error); }
};

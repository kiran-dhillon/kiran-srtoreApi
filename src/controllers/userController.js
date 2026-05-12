const User = require('../models/User');
const { success, fail } = require('../utils/response');

exports.createUser = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    return success(res, 201, 'User created successfully', user);
  } catch (error) { next(error); }
};

exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return success(res, 200, 'Users fetched successfully', users);
  } catch (error) { next(error); }
};

exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return fail(res, 404, 'User not found');
    return success(res, 200, 'User fetched successfully', user);
  } catch (error) { next(error); }
};

exports.updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!user) return fail(res, 404, 'User not found');
    return success(res, 200, 'User updated successfully', user);
  } catch (error) { next(error); }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return fail(res, 404, 'User not found');
    return success(res, 200, 'User deleted successfully', user);
  } catch (error) { next(error); }
};

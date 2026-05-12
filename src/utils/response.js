const sendResponse = (res, statusCode, status, message, data = null) => {
  return res.status(statusCode).json({
    meta: { statusCode, status, message },
    data,
  });
};

const success = (res, statusCode, message, data = null) =>
  sendResponse(res, statusCode, 'success', message, data);

const fail = (res, statusCode, message, data = null) =>
  sendResponse(res, statusCode, 'fail', message, data);

module.exports = { success, fail };

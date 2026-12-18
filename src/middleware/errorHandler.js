function errorHandler(err, req, res, next) {
  const error = err && typeof err === 'object' ? err : new Error(String(err));

  if (error.name === 'InvalidFileTypeError') {
    return res.status(400).json({
      error: { message: error.message, code: 'BAD_REQUEST' },
    });
  }

  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      error: { message: 'form tidak valid atau file terlalu besar', code: 'BAD_REQUEST' },
    });
  }

  if (error.status) {
    return res.status(error.status).json({
      error: { message: error.message, code: error.code || 'ERROR' },
    });
  }

  console.error('ERROR DETAIL:', error);
  return res.status(500).json({
    error: { message: error.message || 'kesalahan server', code: 'INTERNAL' },
  });
}

module.exports = { errorHandler };
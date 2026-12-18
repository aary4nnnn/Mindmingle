const getMobileAccessibility = (req, res) => {
  return res.status(200).json({
    status: 'ok',
    responsive: true,
    message: 'Application is optimized for mobile devices',
    features: [
      'Responsive layouts',
      'Touch-friendly controls',
      'Mobile navigation'
    ]
  });
};

module.exports = {
  getMobileAccessibility
};

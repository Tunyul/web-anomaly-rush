const { getPublishedCatalog } = require('../utils/catalogPolicy');

exports.getAllProducts = (req, res) => {
  res.json(getPublishedCatalog({ includeRoadmap: false }));
};

const { getLaunchScope } = require('../config/launchScope');

const getLaunchScopeSummary = (req, res) => {
  res.json({
    status: 'ok',
    generatedAt: new Date(),
    launchScope: getLaunchScope(),
  });
};

module.exports = {
  getLaunchScopeSummary,
};

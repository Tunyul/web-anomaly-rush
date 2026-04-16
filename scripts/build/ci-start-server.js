process.env.PORT = process.argv[2] || process.env.PORT || '3200';

require('../src/server');

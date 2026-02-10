const express = require('express');
const sequelize = require('./config/db');

const ingestionRoutes = require('./routes/ingestion.routes');
const analyticsRoutes = require('./routes/analytics.routes');

const app = express();
app.use(express.json());

app.use('/v1', ingestionRoutes);
app.use('/v1', analyticsRoutes);

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('DB connected & synced');
  } catch (err) {
    console.error('DB error', err);
  }
})();

app.listen(3000, () => {
  console.log('Server running on port 3000');
});

const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const MeterHistory = sequelize.define(
  'meter_history',
  {
    meterId: { type: DataTypes.STRING, allowNull: false },
    vehicleId: { type: DataTypes.STRING, allowNull: false },
    kwhConsumedAc: DataTypes.FLOAT,
    voltage: DataTypes.FLOAT,
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  },
  {
    freezeTableName: true,
    timestamps: false,
    indexes: [{ fields: ['vehicleId', 'timestamp'] }]
  }
);

module.exports = MeterHistory;

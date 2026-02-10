const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const VehicleHistory = sequelize.define(
  'vehicle_history',
  {
    vehicleId: { type: DataTypes.STRING, allowNull: false },
    soc: DataTypes.FLOAT,
    kwhDeliveredDc: DataTypes.FLOAT,
    batteryTemp: DataTypes.FLOAT,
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

module.exports = VehicleHistory;

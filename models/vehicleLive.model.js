const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const VehicleLive = sequelize.define(
  'vehicle_live',
  {
    vehicleId: { type: DataTypes.STRING, primaryKey: true },
    soc: DataTypes.FLOAT,
    kwhDeliveredDc: DataTypes.FLOAT,
    batteryTemp: DataTypes.FLOAT
  },
  {
    freezeTableName: true,
    timestamps: true
  }
);

module.exports = VehicleLive;

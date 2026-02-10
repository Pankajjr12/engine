const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const MeterLive = sequelize.define(
  'meter_live',
  {
    meterId: { type: DataTypes.STRING, primaryKey: true },
    voltage: DataTypes.FLOAT,
    kwhConsumedAc: DataTypes.FLOAT
  },
  {
    tableName: 'meter_live',
    freezeTableName: true,
    timestamps: true
  }
);

module.exports = MeterLive;

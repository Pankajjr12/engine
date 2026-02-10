const { Op, fn, col } = require('sequelize');
const MeterHistory = require('../models/meterHistory.model');
const VehicleHistory = require('../models/vehicleHistory.model');

exports.getPerformance = async (req, res) => {
  try {
    const { vehicleId } = req.params;
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const dc = await VehicleHistory.findOne({
      attributes: [
        [fn('SUM', col('kwhDeliveredDc')), 'dc'],
        [fn('AVG', col('batteryTemp')), 'avgTemp']
      ],
      where: { vehicleId, timestamp: { [Op.gte]: since } },
      raw: true
    });

    const ac = await MeterHistory.findOne({
      attributes: [[fn('SUM', col('kwhConsumedAc')), 'ac']],
      where: { vehicleId, timestamp: { [Op.gte]: since } },
      raw: true
    });

    const totalDc = Number(dc?.dc || 0);
    const totalAc = Number(ac?.ac || 0);

    res.json({
      vehicleId,
      totalAc,
      totalDc,
      efficiency:
        totalAc > 0 ? Number(((totalDc / totalAc) * 100).toFixed(2)) : 0,
      avgBatteryTemp: Number(dc?.avgTemp || 0)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

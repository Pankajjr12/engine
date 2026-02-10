const MeterHistory = require('../models/meterHistory.model');
const MeterLive = require('../models/meterLive.model');
const VehicleHistory = require('../models/vehicleHistory.model');
const VehicleLive = require('../models/vehicleLive.model');

exports.ingest = async (req, res) => {
  const data = req.body;

  try {
    // Meter ---------------------
    if (data.meterId) {
      if (!data.vehicleId) {
        return res.status(400).json({
          error: 'vehicleId is required for meter telemetry'
        });
      }

      await MeterHistory.create(data);

      await MeterLive.upsert({
        meterId: data.meterId,
        voltage: data.voltage,
        kwhConsumedAc: data.kwhConsumedAc
      });

      return res.json({ status: 'meter_ingested' });
    }

    // Vehicle ----------------------
    if (data.vehicleId) {
      await VehicleHistory.create(data);

      await VehicleLive.upsert({
        vehicleId: data.vehicleId,
        soc: data.soc,
        kwhDeliveredDc: data.kwhDeliveredDc,
        batteryTemp: data.batteryTemp
      });

      return res.json({ status: 'vehicle_ingested' });
    }

    res.status(400).json({ error: 'Unknown telemetry type' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

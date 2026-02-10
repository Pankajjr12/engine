const router = require('express').Router();
const controller = require('../controllers/ingestion.controller');

router.post('/ingest', controller.ingest);

module.exports = router;

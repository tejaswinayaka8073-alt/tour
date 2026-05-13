const express = require('express');
const { getPlaces, addPlace } = require('../controllers/places');

const router = express.Router();

router.get('/:city', getPlaces);
router.post('/', addPlace);

module.exports = router;

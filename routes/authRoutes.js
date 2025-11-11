const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
 
router.post('/registro', authController.registrar);
router.post('/login', authController.login);

router.get('/', (req, res) => {
  res.json({ mensaje: 'Ruta /api/auth funcionando correctamente 🔐' });
});


module.exports = router;
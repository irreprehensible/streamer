const router = require('express').Router();
const auth = require('../middleware/auth');

router.get('/', auth, (req, res) => {
    res.status(200).json({status:'ok', userId:req.userId});
})

module.exports = router;
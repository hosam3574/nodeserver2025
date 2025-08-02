const expreesb=require('express')

const {creatUser}= require('../controllers/userControllers')
const router = express.Router();
router.post('/creat',creatUser)

module.exports=router
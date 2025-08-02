const user =require('../models/User')

exports.getAllUsers = async(req, res )=>{

try{

    const users= await User.find();
    res.status(200).json(user)
}

catch(error){
res.status(500).json({massage:error.massage})
}
 
}
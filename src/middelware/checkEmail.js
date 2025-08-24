import { userModel } from "../modules/user/user.model.js"


export const checkEmail = async (req,res,next)=>{

      //علشان مكررش الايميل 
        const exist = await userModel.findOne({email:req.body.email})
        if(exist) return res.status(401).json({message:"email is aredy exist "}) 
        next()
}
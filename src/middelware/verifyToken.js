import jwt from 'jsonwebtoken'


export const verifyToken = (req,res,next)=>{
     console.log(req.headers.token);
        jwt.verify(req.headers.token, 'NTIG13',async(err , decoded)=>{
             if(err) return res.json({messagr:"invalide"})
              next()
                
    
        })
}
import * as jwt from 'jsonwebtoken'

export const verify=(req,res,next)=>{
    let user=req.header.authorization
    if(!user && !user.startsWith("Bearer")){
        return res.startus(400).json({
            message:'Invalid token or ezperied'
        })
    }

    let token=user.split(' ')[1]
    let valid=jwt.sign(
        token,'swathi16'

    

     )
     if(!valid){
        return res.send('Not valid user')
     }
    next()

    


    
    }
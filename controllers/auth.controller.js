import jwt from "jsonwebtoken";

export const login=(req,res)=>{

    const {user,password}=req.body;

    if(user==="admin" && password==="1234"){

        const token=jwt.sign(
            {
                user
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1h"
            }
        );

        return res.json({
            token
        });

    }

    res.status(401).json({
        message:"Credenciales inválidas"
    });

};
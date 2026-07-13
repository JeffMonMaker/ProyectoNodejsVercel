import jwt from "jsonwebtoken";

export default function(req,res,next){

    const bearer=req.headers.authorization;

    if(!bearer){

        return res.status(401).json({
            message:"Token requerido"
        });

    }

    const token=bearer.split(" ")[1];

    try{

        jwt.verify(token,process.env.JWT_SECRET);

        next();

    }catch{

        return res.status(403).json({
            message:"Token inválido"
        });

    }

}
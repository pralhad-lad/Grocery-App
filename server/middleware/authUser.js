import jwt from 'jsonwebtoken'
//Middleware
const authUser = async (req, res, next) =>{
    const { token } = req.cookies;

    if(!token){
        return res.json({ success: false, message: 'Not Authorized'});
    }
    try {
        
        //decode token
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
        if(tokenDecode.id){
            req.userId = tokenDecode.id;

        } else {
            return res.json({ success: false, message: 'Not Authorized'});
        }
        next() //it will execte controller fun
    } catch (error) {

        res.json({ success: false, message:error.message})
    }
}

export default authUser;

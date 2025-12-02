import User from "../models/User.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

//Register User in database : /api/user/register - USER registeration API controll system
export const register = async (req, res)=>{
    try {
        const {name, email, password} = req.body;

        //Check if data missing
        if(!name || !email || !password){
            return res.json({success: false, message: "Data is Missing"})
        }
        //data is already available - get it from User model file
        const existingUser = await User.findOne({email})

        //if exxisting user is true
        if(existingUser)
            return res.json({success: false, message: "User already exist"})
        
        //user does not exist then we create user and encrypt the password and store it in Database
        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({name, email, password: hashedPassword}); //new user stored in user variable

        //create token
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn:'7d'} ) //_id automatically created in mongodb it is unique for each user
        res.cookie('token', token,{
            httpOnly: true, // prevent javascript to access cookie
            secure: process.env.NODE_ENV === 'production', //use scure cookie in production
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict', //CSRF protection
            maxAge: 7 * 24 * 60 * 60 * 1000, //day * hr * min * sec cookie expire time
        }); //cookie 

        return res.json({success: true, user: {email: user.email, name: user.name}})

    } catch (error) {
        console.log(error.message)
        res.json({success: false, message: error.message});
    }

}

//Login controller user /api/user/login

export const login = async (req,res)=>{
    try {
        const { email, password } = req.body;

        if(!email || !password)
            return res.json({success: false, message: 'password and email required'});

        const user = await User.findOne({email}) //find user using email

        if(!user){
            return res.json({success: false, message: 'Invaid Email or Password'});
        }

        //password checking
        const isMatch = await bcrypt.compare(password, user.password) //compare both password 

        if(!isMatch)
           return res.json({success: false, message: 'Email and password are required'});

        //password matching generate token 

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn:'7d'} ) //_id automatically created in mongodb it is unique for each user
        res.cookie('token', token,{
            httpOnly: true, // prevent javascript to access cookie
            secure: process.env.NODE_ENV === 'production', //use scure cookie in production
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict', //CSRF protection
            maxAge: 7 * 24 * 60 * 60 * 1000, //day * hr * min * sec cookie expire time
        }); //cookie 

        return res.json({success: true, user: {email: user.email, name: user.name}})

    } catch (error) {

        console.log(error.message);
        res.json({success: false, message: error.message})
        
    }
}

// if user is loged in then provide user detail and for user id we need to provide user_id and token addded in cookie
//Check Auth /api/user/is-auth
export const isAuth = async (req,res)=>{
    try {
        const { userId } = req.userId;
        const user = await User.findById(userId).select("-password")
        return res.json({ success: true, user})

    } catch (error) {
        
        console.log(error.message)
        res.json({ success: false, message: error.message});
    }
}

//Logout Controller function api/user/logout
export const logout = async (req,res) =>{
    try {
        
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
        });

        return res.json({ success: true, message: "Logged Out"})

    } catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message});
    }
}
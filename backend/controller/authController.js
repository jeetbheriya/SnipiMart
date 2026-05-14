const User = require('../model/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sendMail = require('../utils/sendMail');

const genToken = (id) => {
    return jwt.sign({ id }, process.env.JET_SECRET, { expiresIn: '7d' });
};

// REGISTER USER
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    
    try {
        const existingUser = await User.findOne({ email }); 
        if ( existingUser ) {
            return res.status(400).json({ message: 'User already exist' });
        }
        
        // Hashing password 
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = User.create({ name, email, password: hashedPassword });
        if (user) {
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            const message = `Your otp for the SnipiMart is ${ otp }`;

            await sendMail(email, 'Welcome to SnipiMart :- Your otp for registration ', message);

            res.status(201).json({ 
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: genToken(user._id)
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Server error' });  
    }
}

// LOGIN USER
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try{
        const user = await User.findOne({ email });
        if(user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: genToken(user._id)
            });
        } else {
            res.status(400).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.log("Login Error : ", error);
        res.status(500).json({ message: 'Server Error'});
    }
};

// GET USERS
const getUsers = async (req, res) => {
    try{
        const users = await User.findOneAndDelete({}).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUsers
};
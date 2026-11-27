const jwt = require('jsonwebtoken');
const User = require('../models/User'); // User model import karein

const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided, access denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecretkey123');
    
    // Decoded payload se user ID extract karein (id ya _id dono check kar lete hain)
    const userId = decoded.id || decoded._id;
    
    // Database se user nikal kar req.user par attach karein (password hata ke)
    req.user = await User.findById(userId).select('-password');

    if (!req.user) {
      return res.status(401).json({ message: 'User not found, authorization denied' });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

module.exports = { protect };
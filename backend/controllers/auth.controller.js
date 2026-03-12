const User = require('../models/User');
const AuditLog = require('../models/AuditLog');
const { generateAccessToken, generateRefreshToken } = require('../config/jwt');


const login = async (req, res) => {
  const { email, password } = req.body;

  // Find all users with this email (multiple roles allowed)
  const users = await User.find({ email });

  if (users.length === 0) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  // Find the user whose password matches
  let user;
  for (const u of users) {
    if (await u.matchPassword(password)) {
      user = u;
      break;
    }
  }

  if (user) {
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    await AuditLog.create({
      userId: user._id,
      role: user.role,
      action: 'LOGIN',
      entity: 'User',
      entityId: user._id
    });

    res.json({
      accessToken,
      refreshToken,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};



const refresh = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ message: 'No refresh token' });

  try {
    const decoded = require('../config/jwt').verifyRefreshToken(refreshToken);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ message: 'User not found' });

    const newAccessToken = generateAccessToken(user);
    res.json({ accessToken: newAccessToken });
  } catch (error) {
    res.status(403).json({ message: 'Invalid refresh token' });
  }
};

module.exports = { login, refresh };

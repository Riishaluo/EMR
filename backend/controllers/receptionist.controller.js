const User = require('../models/User');

const getReceptionists = async (req, res) => {
  try {
    const receptionists = await User.find({ role: 'RECEPTIONIST' }).select('-password');
    res.json(receptionists);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createReceptionist = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    const userExists = await User.findOne({ email, role: 'RECEPTIONIST' });
    if (userExists) {
      return res.status(400).json({ message: 'User with this email already exists as a Receptionist' });
    }


    const user = await User.create({
      name,
      email,
      password,
      role: 'RECEPTIONIST'
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateReceptionist = async (req, res) => {
  try {
    const { name, email } = req.body;
    
    const user = await User.findById(req.params.id);
    if (!user || user.role !== 'RECEPTIONIST') {
      return res.status(404).json({ message: 'Receptionist not found' });
    }

    user.name = name || user.name;
    user.email = email || user.email;

    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getReceptionists,
  createReceptionist,
  updateReceptionist
};

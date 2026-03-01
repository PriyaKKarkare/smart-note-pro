const User = require('../models/User');
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
	const hashed = await bcrypt.hash(req.body.password, 10);

	const user = await User.create({
		username: req.body.username,
		email: req.body.email,
		password: hashed,
	});
	res.json(user);
};

exports.login = async (req, res) => {
	const user = await User.findOne({ email: req.body.email });
	if (!user) return res.status(404).json("User not found");

	const valid = await bcrypt.compare(req.body.password, user.password);
	if (!valid) return res.status(400).json("wrong password");

	const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
	res.json({ token });


}
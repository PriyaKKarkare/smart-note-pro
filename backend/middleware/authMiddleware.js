const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
	const authHeader = req.headers.authorization;
	console.log("sasasa---", req, token);

	console.log("JWT_SECRET:", process.env.JWT_SECRET);
	if (!token) return res.status(401).json("No Token");

	const token = authHeader.startsWith("Bearer ")
		? authHeader.split(" ")[1]
		: authHeader;

	try {
		const verified = jwt.verify(token, process.env.JWT_SECRET);
		console.log("verified", verified);

		req.user = verified;
		next();
	} catch (error) {
		res.status(400).json("Invalid Token");
	}
};
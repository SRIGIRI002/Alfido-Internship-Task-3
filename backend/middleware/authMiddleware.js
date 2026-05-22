const jwt = require("jsonwebtoken");

const protect = async (req, res, next) => {
  let token;

  // Retrieve token from httpOnly cookie
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }
  // Fallback to Authorization Header (Bearer <token>)
  else if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  // Reject if no token
  if (!token) {
    return res.status(401).json({ error: "Access denied. No session token provided." });
  }

  try {
    const JWT_SECRET = process.env.JWT_SECRET || "task_manager_jwt_secret_key_123";
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Attach decoded user info to the request object
    req.user = {
      _id: decoded.id,
      username: decoded.username
    };
    
    next();
  } catch (error) {
    res.status(401).json({ error: "Authentication failed. Session expired or invalid token." });
  }
};

module.exports = { protect };

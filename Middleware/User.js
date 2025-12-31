const jwt = require("jsonwebtoken");

const auth = (isAdminRequired = false) => {
  return (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
          success: false,
          message: "Authorization token missing",
        });
      }

      const token = authHeader.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // attach user to request
      req.user = {
        _id: decoded.id,
        isAdmin: decoded.isAdmin, // ✅ changed
      };

      // admin check
      if (isAdminRequired && !decoded.isAdmin) {
        return res.status(403).json({
          success: false,
          message: "Admins only",
        });
      }

      next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token",
      });
    }
  };
};

module.exports = auth;

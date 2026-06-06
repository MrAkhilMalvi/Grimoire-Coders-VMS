const config = require('config');
const httpStatus = require('http-status');
const APIError = require('./APIError');
const jwt = require('jsonwebtoken');

const jwtSecret ='Lionking9' ;//config.get("App.config.jwtSecret");


// ----------------------------
// Create Token (EXPORT THIS)
// ----------------------------
  function createToken (result)  {
  return jwt.sign({
        user_id : result.user_id,
        first_name : result.first_name,
        last_name : result.last_name,
        user_email : result.user_email,
        user_mobile : result.user_phone,
        role_code : result.role_code
  }, jwtSecret,     // PRODUCTION
    { expiresIn: "7d" }
  );
};

// ----------------------------
// Verify Token Middleware
// ----------------------------
 function verifyToken (req, res, next) {
  let token =
    req.header("x-auth-token") ||
    req.headers.authorization?.split(" ")[1];

  if (!token) {
    return next(new APIError("No token provided", httpStatus.UNAUTHORIZED, true, true));
  }

  jwt.verify(
    token,
    jwtSecret,
    // || config.get("App.config.jwtSecret"),
    (err, decoded) => {
      if (err) {
        if (err.name === "TokenExpiredError") {
          return res.status(401).json({
            message: "Token expired"
          });
        }
  
        return res.status(401).json({
          message: "Invalid token"
        });
      
      }
      req.user = decoded;
      next();
    }
  );
};

module.exports = {verifyToken,createToken};

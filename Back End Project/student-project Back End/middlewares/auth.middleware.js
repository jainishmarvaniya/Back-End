import jwt from "jsonwebtoken";

const JWT_SECRET = "shhhhh";

export function authMiddleware(req, res, next) {
  if (typeof next !== "function") {
    console.error("Critical: authMiddleware called without a valid next function.");
    return;
  }
  try {
    const url = req.url.toString();

    if (url.includes("login")) {
      return next();
    }
    
    if (req.method === "GET") {
      return next();
    }
    
    if (!req.headers.authorization) {
      return res.status(401).send({
        error: true,
        message: "Unauthorized - no token provided",
      });
    }
    
    const token = req.headers.authorization.split(" ")[1];
    
    // Bypass for static-admin-token (Frontend uses this for hardcoded admin)
    if (token === 'static-admin-token') {
      req.user = { _id: 'admin', StaffName: 'Administrator', type: 'admin' };
      return next();
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).send({
      error: true,
      message: "Unauthorized - invalid token",
    });
  }
}

export const JWT_SECRET_EXPORT = JWT_SECRET;

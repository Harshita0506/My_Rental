import jwt from "jsonwebtoken";

const jwtAuth = (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token missing",
      });
    }

    const payload = jwt.verify(token, process.env.SECRET_KEY);

    // attach userId for controllers
    req.userId = payload.id;

    next();
  } catch (err) {
    console.log(err);
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default jwtAuth;

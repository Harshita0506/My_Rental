import jwt from "jsonwebtoken";
import UserRepository from "../features/users/user.repository.js";

const userRepository = new UserRepository();

const landOwnerAuth = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token missing",
      });
    }

    const payload = jwt.verify(token, process.env.SECRET_KEY);

    const user = await userRepository.getUserById(payload.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.userType !== "landowner") {
      return res.status(403).json({
        success: false,
        message: "Only landowner can access this route",
      });
    }

    // attach userId for downstream controllers
    req.userId = user._id.toString();

    next();
  } catch (err) {
    console.log(err);
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default landOwnerAuth;

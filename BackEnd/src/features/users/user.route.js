import express from "express";
import UserController from "./user.controller.js";
import adminAuth from "../../middleware/adminAuth.js";
import jwtAuth from "../../middleware/jwtAuth.js";

const userRouter = express.Router();
const userController = new UserController();

// get all users (admin)
userRouter.get("/", adminAuth, (req, res) => {
  userController.getAllUsers(req, res);
});

// get all landowners (admin)
userRouter.get("/landowners-list", adminAuth, (req, res) => {
  userController.getAllLandlords(req, res);
});

// get all renters (admin)
userRouter.get("/renters-list", adminAuth, (req, res) => {
  userController.getAllRenters(req, res);
});

// register user
userRouter.post("/register", (req, res) => {
  userController.registerUser(req, res);
});

// login user
userRouter.post("/login", (req, res) => {
  userController.loginUser(req, res);
});

// logout user (protected)
userRouter.post("/logout", jwtAuth, (req, res) => {
  userController.logout(req, res);
});

// check authenticated user (IMPORTANT)
userRouter.get("/me", jwtAuth, (req, res) => {
  return res.status(200).json({
    success: true,
    userId: req.userId,
  });
});

// edit profile
userRouter.put("/editprofile", jwtAuth, (req, res) => {
  userController.editProfile(req, res);
});

// delete user (admin)
userRouter.delete("/delete/:id", adminAuth, (req, res) => {
  userController.deleteUser(req, res);
});

// forget password
userRouter.post("/password/forget", (req, res) => {
  userController.forgetPassword(req, res);
});

// reset password
userRouter.post("/password/reset/:token", (req, res) => {
  userController.resetPassword(req, res);
});

// update password
userRouter.put("/password/update", jwtAuth, (req, res) => {
  userController.updatePassword(req, res);
});

export default userRouter;

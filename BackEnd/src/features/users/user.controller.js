import UserRepository from "./user.repository.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import sendWelcomeEmail from "../../util/email/welcomeMail.js";
import sendPasswordResetEmail from "../../util/email/resetPassword.js";
import crypto from "crypto";

export default class UserController {
  constructor() {
    this.userRepository = new UserRepository();
  }

  // ================= ADMIN =================
  async getAllUsers(req, res) {
    try {
      const users = await this.userRepository.getAllUsers();
      return res.status(200).json({ success: true, users });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  // ================= REGISTER =================
  async registerUser(req, res) {
    try {
      const { email } = req.body;

      const existingUser = await this.userRepository.findUserByEmail({ email });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "Email already registered!",
        });
      }

      const registeredUser = await this.userRepository.registerUser(req.body);

      // 🔥 Email is SIDE EFFECT → must NOT break signup
      try {
        await sendWelcomeEmail(registeredUser);
      } catch (emailErr) {
        console.log(
          "Welcome email failed but user registered:",
          emailErr.message
        );
      }

      return res.status(201).json({
        success: true,
        message: "Registration successful",
        registeredUser,
      });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: err.message || "Something went wrong",
      });
    }
  }

  // ================= LOGIN =================
  async loginUser(req, res) {
    const { email, password } = req.body;

    try {
      const user = await this.userRepository.findUserByEmail({ email }, true);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      const token = jwt.sign(
        { id: user._id },
        process.env.SECRET_KEY,
        { expiresIn: process.env.JWT_Expire }
      );

      return res
        .cookie("token", token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite:
            process.env.NODE_ENV === "production" ? "none" : "lax",
          maxAge: 7 * 24 * 60 * 60 * 1000,
        })
        .status(200)
        .json({ success: true, user });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  // ================= LOGOUT =================
  async logout(req, res) {
    return res
      .clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite:
          process.env.NODE_ENV === "production" ? "none" : "lax",
      })
      .status(200)
      .json({ success: true, message: "Logout successful" });
  }

  // ================= EDIT PROFILE =================
  async editProfile(req, res) {
    const userId = req.userId;
    await this.userRepository.updateUserById(userId, req.body);
    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
    });
  }

  // ================= FORGET PASSWORD =================
  async forgetPassword(req, res) {
    const { email } = req.body;

    try {
      const user = await this.userRepository.findUserByEmail({ email }, true);
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      const resetToken = await user.getResetPasswordToken();

      // 🔥 Email failure should NOT fail API
      try {
        await sendPasswordResetEmail(user, resetToken);
      } catch (emailErr) {
        console.log("Reset email failed:", emailErr.message);
      }

      return res.status(200).json({
        success: true,
        message: "Password reset link sent to email",
      });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong",
      });
    }
  }

  // ================= RESET PASSWORD =================
  async resetPassword(req, res) {
    const { token } = req.params;

    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const user = await this.userRepository.findUserForPasswordReset(
      hashedToken
    );

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired token",
      });
    }

    const { password, confirmPassword } = req.body;
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password updated successfully",
    });
  }

  // ================= DELETE USER =================
  async deleteUser(req, res) {
    const deletedUser = await this.userRepository.deleteUser(req.body.id);
    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  }

  // ================= LIST USERS =================
  async getAllRenters(req, res) {
    const renters = await this.userRepository.getAllRenters();
    return res.status(200).json({ success: true, renters });
  }

  async getAllLandlords(req, res) {
    const landlords = await this.userRepository.getAllLandlords();
    return res.status(200).json({ success: true, landlords });
  }
}

import UserSchema from "./user.schema.js";
import mongoose from "mongoose";

const userModel = mongoose.model("User", UserSchema);

export default class UserRepository {
  // register user
  async registerUser(userObj) {
    const user = new userModel(userObj);
    await user.save();
    return user;
  }

  // find user by id
  async getUserById(id) {
    const user = await userModel.findOne({ _id: id });
    return user;
  }

  // find user by email
  async findUserByEmail(factor, withPassword = false) {
    if (withPassword) {
      return await userModel.findOne(factor).select("+password");
    }
    return await userModel.findOne(factor);
  }

  // find user for password reset
  async findUserForPasswordReset(hashToken) {
    return await userModel.findOne({
      resetPasswordToken: hashToken,
      resetPasswordExpire: { $gt: Date.now() },
    });
  }

  // get all users
  async getAllUsers() {
    return await userModel.find({});
  }

  // update user (return updated doc)
  async updateUserById(id, data) {
    return await userModel.findOneAndUpdate(
      { _id: id },
      { ...data },
      { new: true }
    );
  }

  // delete user by id
  async deleteUser(id) {
    return await userModel.findOneAndDelete({ _id: id });
  }

  // get all renters
  async getAllRenters() {
    return await userModel.find({ userType: "renter" });
  }

  // get all landlords
  async getAllLandlords() {
    return await userModel.find({ userType: "landowner" });
  }
}

import mongoose from "mongoose";
import requestSchema from "./request.schema.js";

const requestModel = mongoose.model("Request", requestSchema);

class RequestRepository {
  async toggleRequest(renterId, roomId) {
    try {
      const existingRequest = await requestModel.findOne({ renterId, roomId });

      if (!existingRequest) {
        const newRequest = new requestModel({ renterId, roomId });
        await newRequest.save();
        return newRequest;
      }

      return await requestModel.findOneAndDelete({ renterId, roomId });
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  async deleteAllRequest(roomId) {
    try {
      return await requestModel.deleteMany({ roomId });
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  async getRequest(renterId, roomId) {
    try {
      const request = await requestModel.findOne({ renterId, roomId });
      return Boolean(request);
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  async deleteRequestByRandR(renterId, roomId) {
    try {
      return await requestModel.findOneAndDelete({ renterId, roomId });
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  async getUser(roomId) {
    try {
      return await requestModel
        .find({ roomId })
        .populate("renterId");
    } catch (err) {
      console.log(err);
      throw err;
    }
  }
}

export default RequestRepository;

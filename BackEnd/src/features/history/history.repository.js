import mongoose from "mongoose";
import HistorySchema from "./history.schema.js";

const HistoryModel = mongoose.model("History", HistorySchema);

class HistoryRepository {
  async createHistory(historyObj) {
    try {
      const history = new HistoryModel(historyObj);
      await history.save();
      return history;
    } catch (err) {
      if (err.code === 11000) {
        throw new Error("This relation already exists.");
      }
      throw err;
    }
  }

  async getRenterHistory(relationId) {
    try {
      return await HistoryModel.find({ relationId }).sort({ date: -1 });
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  async updateHistory(historyId, updatedHistory) {
    try {
      return await HistoryModel.findOneAndUpdate(
        { _id: historyId },
        { ...updatedHistory },
        { new: true }
      );
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  async deleteHistory(id) {
    try {
      return await HistoryModel.findOneAndDelete({ _id: id });
    } catch (err) {
      console.log(err);
      throw err;
    }
  }
}

export default HistoryRepository;

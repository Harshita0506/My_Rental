import RoomSchema from "./room.schema.js";
import mongoose from "mongoose";

const RoomModel = mongoose.model("Room", RoomSchema);

class RoomRepository {
  async getRoomDetails(id) {
    return await RoomModel.findOne({ _id: id })
      .populate("owner")
      .lean();
  }

  // change room status by room id
  async changeStatus(id) {
    const room = await RoomModel.findOne({ _id: id });

    if (!room) {
      return null;
    }

    room.isAvailable = false;
    await room.save();
    return room;
  }

  // get room by id
  async getRoomById(id) {
    return await RoomModel.findOne({ _id: id });
  }

  // get available rooms
  async availableRoom() {
    return await RoomModel.find({ isAvailable: true });
  }

  // get unavailable rooms
  async unAvailableRoom() {
    return await RoomModel.find({ isAvailable: false });
  }

  // register room
  async registerRoom(roomObj) {
    const room = new RoomModel(roomObj);
    await room.save();
    return room;
  }

  // get rooms by owner id
  async getRoomsByOwnerId(id) {
    return await RoomModel.find({ owner: id });
  }

  // get all rooms
  async allRooms() {
    return await RoomModel.find({});
  }

  // delete room by id
  async deleteRoom(id) {
    return await RoomModel.findOneAndDelete({ _id: id });
  }
}

export default RoomRepository;

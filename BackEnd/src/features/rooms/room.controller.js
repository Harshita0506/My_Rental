import RoomRepository from "./room.repository.js";

export default class RoomController {
  constructor() {
    this.roomRepository = new RoomRepository();
  }

  async getRoomDetails(req, res) {
    const id = req.params.id;
    try {
      const rooms = await this.roomRepository.getRoomDetails(id);

      if (!rooms) {
        return res
          .status(404)
          .json({ success: false, message: "Room not found" });
      }

      const { homeAddress, name, houseName } = rooms.owner;
      const cleanedRoom = {
        ...rooms,
        owner: { homeAddress, name, houseName },
      };

      return res.json({ success: true, room: cleanedRoom });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  // register room
  async registerRoom(req, res) {
    const roomObj = req.body;
    roomObj.owner = req.userId; // ✅ JWT based

    try {
      const result = await this.roomRepository.registerRoom(roomObj);
      return res.json({ success: true, room: result });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  // get all rooms (admin)
  async getAllRoom(req, res) {
    try {
      const rooms = await this.roomRepository.allRooms();
      return res.json({ success: true, rooms });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  // get rooms by owner
  async getRoomsByOwnerId(req, res) {
    const ownerId = req.userId; // ✅ JWT based

    try {
      const rooms = await this.roomRepository.getRoomsByOwnerId(ownerId);
      return res.status(200).json({ success: true, message: rooms });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  // delete room
  async deleteRoom(req, res) {
    const { id } = req.params;
    try {
      const result = await this.roomRepository.deleteRoom(id);

      if (!result) {
        return res
          .status(404)
          .json({ success: false, message: "Room not found!" });
      }

      return res
        .status(200)
        .json({ success: true, message: "Room deleted successfully!" });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  // update room
  async updateRoom(req, res) {
    const roomId = req.params.id;
    const roomObj = req.body;

    try {
      const room = await this.roomRepository.getRoomById(roomId);

      if (!room) {
        return res
          .status(404)
          .json({ success: false, message: "Room not found" });
      }

      Object.assign(room, roomObj);
      await room.save();

      return res.json({ success: true, message: room });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  // toggle room availability
  async toggleRoomAssign(req, res) {
    const roomId = req.params.roomId;

    try {
      const room = await this.roomRepository.getRoomById(roomId);

      if (!room) {
        return res
          .status(404)
          .json({ success: false, message: "Room not found" });
      }

      room.isAvailable = !room.isAvailable;
      await room.save();

      return res.json({ success: true, message: "Room is toggled!" });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  // available rooms
  async getAvailableRoom(req, res) {
    const rooms = await this.roomRepository.availableRoom();
    return res.status(200).json({ success: true, message: rooms });
  }

  // unavailable rooms
  async getUnAvailableRoom(req, res) {
    const rooms = await this.roomRepository.unAvailableRoom();
    return res.status(200).json({ success: true, message: rooms });
  }
}

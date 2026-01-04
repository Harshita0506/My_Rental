import express from "express";
import RoomController from "./room.controller.js";
import landOwnerAuth from "../../middleware/landOwners.js";
import adminAuth from "../../middleware/adminAuth.js";
import jwtAuth from "../../middleware/jwtAuth.js";

const roomRouter = express.Router();
const roomController = new RoomController();

// get room by id
roomRouter.get("/roomDetails/:id", jwtAuth, (req, res) => {
  roomController.getRoomDetails(req, res);
});

// add new room (landowner)
roomRouter.post("/", landOwnerAuth, (req, res) => {
  roomController.registerRoom(req, res);
});

// get all rooms (admin)
roomRouter.get("/getAllRoomsDetails", adminAuth, (req, res) => {
  roomController.getAllRoom(req, res);
});

// get rooms by owner (landowner)
roomRouter.get("/myRoom", landOwnerAuth, (req, res) => {
  roomController.getRoomsByOwnerId(req, res);
});

// delete room
roomRouter.delete("/:id", landOwnerAuth, (req, res) => {
  roomController.deleteRoom(req, res);
});

// update room
roomRouter.put("/:id", landOwnerAuth, (req, res) => {
  roomController.updateRoom(req, res);
});

// toggle availability
roomRouter.post("/toggle-room/:roomId", landOwnerAuth, (req, res) => {
  roomController.toggleRoomAssign(req, res);
});

// get available rooms (authenticated users)
roomRouter.get("/availableRoom", jwtAuth, (req, res) => {
  roomController.getAvailableRoom(req, res);
});

// get unavailable rooms (admin)
roomRouter.get("/unAvailableRoom", adminAuth, (req, res) => {
  roomController.getUnAvailableRoom(req, res);
});

export default roomRouter;

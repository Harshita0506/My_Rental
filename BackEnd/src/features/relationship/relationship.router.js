import express from "express";
import RelationshipController from "./relationship.controller.js";
import landOwnerAuth from "../../middleware/landOwners.js";
import jwtAuth from "../../middleware/jwtAuth.js";

const relationshipRouter = express.Router();
const relationshipController = new RelationshipController();

// accept renter request
relationshipRouter.post("/accept", landOwnerAuth, (req, res) => {
  relationshipController.accept(req, res);
});

// reject renter request
relationshipRouter.post("/reject", landOwnerAuth, (req, res) => {
  relationshipController.rejectRequest(req, res);
});

// get renters of landowner
relationshipRouter.get("/renters", landOwnerAuth, (req, res) => {
  relationshipController.getRenters(req, res);
});

// check if room is already in relationship
relationshipRouter.get("/room-status", landOwnerAuth, (req, res) => {
  relationshipController.isRoomAvailable(req, res);
});

// archive renter (status update)
relationshipRouter.patch("/archive", landOwnerAuth, (req, res) => {
  relationshipController.removeRenter(req, res);
});

// permanently delete renter + history
relationshipRouter.delete("/renter/:id", landOwnerAuth, (req, res) => {
  relationshipController.deleteRenter(req, res);
});

// get room details for renter
relationshipRouter.get("/room", jwtAuth, (req, res) => {
  relationshipController.getRoomDetailsByRenterId(req, res);
});

// get renter history
relationshipRouter.get("/history", jwtAuth, (req, res) => {
  relationshipController.getHistoryOfRenter(req, res);
});

// check if renter is engaged
relationshipRouter.get("/engaged", jwtAuth, (req, res) => {
  relationshipController.engaged(req, res);
});

// check if relation is archived
relationshipRouter.get("/archive-status", landOwnerAuth, (req, res) => {
  relationshipController.isArchieve(req, res);
});

// check relation exists for room
relationshipRouter.get("/exists", landOwnerAuth, (req, res) => {
  relationshipController.relationByRoomId(req, res);
});

export default relationshipRouter;

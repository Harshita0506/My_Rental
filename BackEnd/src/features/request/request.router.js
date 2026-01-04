import express from "express";
import jwtAuth from "../../middleware/jwtAuth.js";
import RequestController from "./request.controller.js";
import landOwnerAuth from "../../middleware/landOwners.js";

const requestRouter = express.Router();
const requestController = new RequestController();

// this route MUST come first (more specific)
requestRouter.get("/users/:id", landOwnerAuth, (req, res) => {
  requestController.getUsers(req, res);
});

// toggle request of renter
requestRouter.post("/:id", jwtAuth, (req, res) => {
  requestController.toggleRequest(req, res);
});

// check request exists or not
requestRouter.get("/:id", jwtAuth, (req, res) => {
  requestController.getRequest(req, res);
});

export default requestRouter;

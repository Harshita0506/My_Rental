import express from "express";
import HistoryController from "./history.controller.js";
import jwtAuth from "../../middleware/jwtAuth.js";
import landOwnerAuth from "../../middleware/landOwners.js";

const historyRouter = express.Router();
const historyController = new HistoryController();

// create history entry for a relation (landowner)
historyRouter.post(
  "/relation/:relationId",
  landOwnerAuth,
  (req, res) => {
    historyController.createHistory(req, res);
  }
);

// get renter payment history (authenticated user)
historyRouter.get(
  "/relation/:relationId",
  jwtAuth,
  (req, res) => {
    historyController.getRenterHistory(req, res);
  }
);

// update a history record (landowner)
historyRouter.patch(
  "/:historyId",
  landOwnerAuth,
  (req, res) => {
    historyController.updateRenterHistory(req, res);
  }
);

// delete a history record (landowner)
historyRouter.delete(
  "/:historyId",
  landOwnerAuth,
  (req, res) => {
    historyController.deleteHistory(req, res);
  }
);

export default historyRouter;

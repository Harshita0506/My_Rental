import express from "express";
import FavouriteController from "./favourite.controller.js";
import jwtAuth from "../../middleware/jwtAuth.js";

const favouriteRouter = express.Router();
const favouriteController = new FavouriteController();

// add or remove favourite room (toggle)
favouriteRouter.post("/toggle/:roomId", jwtAuth, (req, res) => {
  favouriteController.toggleFavourite(req, res);
});

// get logged-in user's favourite rooms
favouriteRouter.get("/my-favourites", jwtAuth, (req, res) => {
  favouriteController.getFavourite(req, res);
});

// check if room is favourite
favouriteRouter.get("/exists/:roomId", jwtAuth, (req, res) => {
  favouriteController.isFavouriteRoom(req, res);
});

export default favouriteRouter;

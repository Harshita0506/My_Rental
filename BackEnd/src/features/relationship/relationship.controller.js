import RequestRepository from "../request/request.respository.js";
import RelationshipSchma from "./relationship.repository.js";

class RelationshipController {
  constructor() {
    this.relaltionshipRepository = new RelationshipSchma();
    this.requestRepository = new RequestRepository();
  }

  async accept(req, res) {
    const ownerId = req.userId;
    const { roomId, renterId } = req.body;

    try {
      await this.relaltionshipRepository.acceptRequest({
        ownerId,
        roomId,
        renterId,
      });
      return res
        .status(200)
        .json({ success: true, message: "Added to your room" });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  async rejectRequest(req, res) {
    const { renterId, roomId } = req.body;
    try {
      const rejectedReq = await this.requestRepository.deleteRequestByRandR(
        renterId,
        roomId
      );
      return res.status(200).json({ success: true, message: rejectedReq });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  async getRenters(req, res) {
    const ownerId = req.userId;
    try {
      const renters = await this.relaltionshipRepository.getRentersDetail(
        ownerId
      );
      return res.status(200).json({ success: true, renters });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  // is the room available or not
  async isRoomAvailable(req, res) {
    const { roomId } = req.body;
    try {
      const room = await this.relaltionshipRepository.findRelationByRoomId(
        roomId
      );
      const result = room?.status === "active";
      return res.status(200).json({ success: true, renters: result });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  async removeRenter(req, res) {
    const { relationId } = req.body;
    try {
      await this.relaltionshipRepository.changeStatus(relationId);
      return res
        .status(200)
        .json({ success: true, relation: "Renter Archived!" });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  // delete relation
  async deleteRenter(req, res) {
    const relationId = req.params.id;
    try {
      const deletedUser = await this.relaltionshipRepository.deleteRenter(
        relationId
      );
      return res
        .status(200)
        .json({ success: true, deletedRelation: deletedUser });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  async getRoomDetailsByRenterId(req, res) {
    const userId = req.userId;
    try {
      const room = await this.relaltionshipRepository.getRoomDetails(userId);
      return res.status(200).json({ success: true, room });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  async getHistoryOfRenter(req, res) {
    const userId = req.userId;
    try {
      const histories =
        await this.relaltionshipRepository.getHistoriesOfRenter(userId);
      return res.status(200).json({ success: true, histories });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  // searched by renter
  async engaged(req, res) {
    const userId = req.userId;
    try {
      const findRenterId =
        await this.relaltionshipRepository.isEngaged(userId);
      return res
        .status(200)
        .json({ success: true, message: Boolean(findRenterId) });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  // used by landowner
  async isArchieve(req, res) {
    const userId = req.userId;
    const { relationId } = req.body;
    try {
      const findRenterId =
        await this.relaltionshipRepository.isArchieve(userId, relationId);
      return res
        .status(200)
        .json({ success: true, message: !findRenterId });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }

  async relationByRoomId(req, res) {
    const { roomId } = req.body;
    try {
      const isRelationship =
        await this.relaltionshipRepository.isRelation(roomId);
      return res
        .status(200)
        .json({ success: true, message: Boolean(isRelationship) });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Something went wrong with database",
      });
    }
  }
}

export default RelationshipController;

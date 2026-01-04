import mongoose from "mongoose";
import relationshipSchema from "./relationship.schema.js";
import RoomRepository from "../rooms/room.repository.js";
import RequestRepository from "../request/request.respository.js";
import HistorySchema from "../history/history.schema.js";

const relationshipModel = mongoose.model("relationship", relationshipSchema);
const historyModel = mongoose.model("history", HistorySchema);

const roomRepository = new RoomRepository();
const requestRepository = new RequestRepository();

class RelationshipSchma {
  // accept renter request
  async acceptRequest(acceptObj) {
    try {
      const { roomId } = acceptObj;

      const room = await roomRepository.changeStatus(roomId);
      if (!room) {
        throw new Error("Room not found while accepting request");
      }

      await requestRepository.deleteAllRequest(roomId);

      const newRelationShip = new relationshipModel(acceptObj);
      await newRelationShip.save();

      return newRelationShip;
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  // get renters detail for owner
  async getRentersDetail(ownerId) {
    try {
      const relations = await relationshipModel
        .find({ ownerId })
        .populate("renterId")
        .populate("roomId");

      return relations.map((item) => ({
        renterStatus: item.status,
        relationId: item._id,
        renterDetails: item.renterId,
        roomDetails: {
          roomNumber: item.roomId?.roomNumber,
          roomId: item.roomId?._id,
          roomType: item.roomId?.roomType,
          rentPrice: item.roomId?.rentPrice,
        },
      }));
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  // find relation by room id
  async findRelationByRoomId(roomId) {
    try {
      return await relationshipModel.findOne({ roomId });
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  // archive renter
  async changeStatus(relationId) {
    try {
      const relation = await relationshipModel.findOne({ _id: relationId });
      if (!relation) return null;

      relation.status = "archive";
      await relation.save();
      return relation;
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  // delete renter relation
  async deleteRenter(relationId) {
    try {
      const deletedRelation = await relationshipModel.findOneAndDelete({
        _id: relationId,
      });

      await historyModel.deleteMany({ relationId });
      return deletedRelation;
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  // get room details for renter
  async getRoomDetails(userId) {
    try {
      const relation = await relationshipModel
        .findOne({ renterId: userId, status: "active" })
        .populate("roomId")
        .populate("ownerId");

      if (!relation) return null;

      return {
        houseName: relation.ownerId?.houseName,
        ownerNumber: relation.ownerId?.phoneNumber,
        ownerName: relation.ownerId?.name,
        ownerEmail: relation.ownerId?.email,
        roomDetails: relation.roomId,
      };
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  // get renter history
  async getHistoriesOfRenter(userId) {
    try {
      const relation = await relationshipModel.findOne({
        renterId: userId,
        status: "active",
      });

      if (!relation) return [];

      return await historyModel
        .find({ relationId: relation._id })
        .sort({ date: -1 });
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  // check if renter is engaged
  async isEngaged(userId) {
    try {
      const relation = await relationshipModel.findOne({ renterId: userId });
      return relation?.status === "active";
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  // check archive status
  async isArchieve(userId, relationId) {
    try {
      const relation = await relationshipModel.findOne({
        ownerId: userId,
        _id: relationId,
      });
      return relation?.status === "active";
    } catch (err) {
      console.log(err);
      throw err;
    }
  }

  // check if room exists in relation
  async isRelation(roomId) {
    try {
      const relation = await relationshipModel.findOne({ roomId });
      return Boolean(relation);
    } catch (err) {
      console.log(err);
      throw err;
    }
  }
}

export default RelationshipSchma;

from flask import jsonify
from flask_jwt_extended import jwt_required

from app.services import RoomsService


class RoomsController:
    @staticmethod
    def listRooms():
        try:
            rooms = RoomsService.listRooms()
            rooms_dict = [room.to_dict_light() for room in rooms]

            return jsonify(rooms_dict), 200
        except ValueError as e:
            return jsonify({"error": str(e)}), 401

    @staticmethod
    def getRoom(id: int):
        try:
            room = RoomsService.getRoom(id)

            return jsonify(room.to_dict()), 200
        except ValueError as e:
            return jsonify({"error": str(e)}), 401

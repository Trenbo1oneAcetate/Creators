from flask import jsonify
from flask_jwt_extended import get_jwt_identity, jwt_required

from app.services import UserService


class UsersController:

    @jwt_required()
    @staticmethod
    def getProfile():
        try:
            username = get_jwt_identity()
            user = UserService.getUser(username)

            return jsonify(user.to_dict()), 200
        except ValueError as e:
            return jsonify({"error": str(e)}), 400

    @jwt_required()
    @staticmethod
    def bookingsByUser():
        try:
            username = get_jwt_identity()
            allBookings = UserService.bookingByUser(username)

            return jsonify(allBookings), 200
        except ValueError as e:
            return jsonify({"error": str(e)}), 400

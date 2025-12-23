from flask import jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required

from app.services import BookingsService


class BookingController:
    @staticmethod
    def bookingsRoomByDate():
        try:
            room_id = request.args.get("room_id", type=int)
            date_str = request.args.get("date")

            if not room_id or not date_str:
                return jsonify({"error": "room_id and date are required"}), 400

            allBookings = BookingsService.bookingsRoomByDate(room_id, date_str)

            return jsonify([b.to_dict() for b in allBookings]), 200
        except ValueError as e:
            return jsonify({"error": str(e)}), 400

    @jwt_required()
    @staticmethod
    def getProfile():
        try:
            username = get_jwt_identity()
            user = BookingsService.getUser(username)

            return jsonify(user.to_dict()), 200
        except ValueError as e:
            return jsonify({"error": str(e)}), 400

    @jwt_required()
    @staticmethod
    def bookRoom():
        data = request.get_json() or {}

        try:
            username = get_jwt_identity()
            service_ids = data.get("service_ids")
            if service_ids is None:
                service_ids = []

            booking = BookingsService.bookRoom(
                username=username,
                room_id=data["room_id"],
                slot_time=data["slot_time"],
                date=data["date"],
                service_ids=service_ids,
            )

            return jsonify(booking), 201

        except KeyError as e:
            return jsonify({"error": f"Отсутствует поле {str(e)}"}), 400
        except ValueError as e:
            return jsonify({"error": str(e)}), 400

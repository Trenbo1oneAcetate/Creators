from flask import Blueprint
from app.controllers import BookingController

bookings_bp = Blueprint("bookings", __name__)

bookings_bp.add_url_rule(
    "", view_func=BookingController.bookingsRoomByDate, methods=["GET"]
)

bookings_bp.add_url_rule("", view_func=BookingController.bookRoom, methods=["POST"])

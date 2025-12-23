from flask import Blueprint
from app.controllers import RoomsController

rooms_bp = Blueprint("rooms", __name__)

rooms_bp.add_url_rule("", view_func=RoomsController.listRooms, methods=["GET"])
rooms_bp.add_url_rule("/<int:id>", view_func=RoomsController.getRoom, methods=["GET"])

from flask import Blueprint
from app.controllers import UsersController

users_bp = Blueprint("users", __name__)

users_bp.add_url_rule(
    "/bookings",
    view_func=UsersController.bookingsByUser,
    methods=["GET"],
)

users_bp.add_url_rule(
    "/profile",
    view_func=UsersController.getProfile,
    methods=["GET"],
)

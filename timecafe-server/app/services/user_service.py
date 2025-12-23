from app.models import Booking, Room, User
from app import db


class UserService:
    @staticmethod
    def getUser(username: str):
        user = User.query.filter_by(username=username).first()

        return user

    @staticmethod
    def bookingByUser(username: str):
        user = User.query.filter_by(username=username).first()
        if not user:
            return []

        bookings = Booking.query.filter(Booking.user_id == user.id).all()

        result = []
        for b in bookings:
            data = b.to_dict()
            room = Room.query.get(b.room_id)  # находим комнату по id
            data["room"] = room.to_dict_light() if room else None
            data.pop("room_id", None)
            result.append(data)

        return result

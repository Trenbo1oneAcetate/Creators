from datetime import datetime, timedelta, timezone
from app.models import Booking, Room, Service, User
from app import db
from dateutil import parser

SLOTS = [
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
    "22:00",
    "23:00",
]


class BookingsService:
    @staticmethod
    def bookingsRoomByDate(room_id: int, date_str: str):
        date = parser.isoparse(date_str)

        start_of_day = date.replace(hour=0, minute=0, second=0, microsecond=0)
        end_of_day = start_of_day + timedelta(days=1)

        bookings = (
            Booking.query.filter(Booking.room_id == room_id)
            .filter(Booking.date >= start_of_day)
            .filter(Booking.date < end_of_day)
            .all()
        )

        return bookings

    @staticmethod
    def bookRoom(
        username: str,
        room_id: int,
        slot_time: str,
        date: str,
        service_ids: list[int] = None,
    ):
        user = User.query.filter_by(username=username).first()
        if not user:
            raise ValueError("Пользователь не найден!")

        room = Room.query.get(room_id)
        if not room:
            raise ValueError("Зал не найден")

        if slot_time not in SLOTS:
            raise ValueError("Неверное время слота")
        try:
            parsed_dt = datetime.fromisoformat(date.replace("Z", "+00:00"))
        except ValueError:
            raise ValueError("Неверный формат даты. Используйте ISO 8601")

        overlap = Booking.query.filter(
            Booking.room_id == room_id,
            Booking.date == parsed_dt,
            Booking.slot_time == slot_time,
        ).first()

        if overlap:
            raise ValueError("Зал уже забронирован на этот слот")

        # 6. Создаём бронь
        booking = Booking(
            user_id=user.id, room_id=room_id, slot_time=slot_time, date=parsed_dt
        )

        # 7. Привязываем услуги (если есть)
        if service_ids:
            services = Service.query.filter(Service.id.in_(service_ids)).all()
            booking.services = services

        db.session.add(booking)
        db.session.commit()

        return booking.to_dict()

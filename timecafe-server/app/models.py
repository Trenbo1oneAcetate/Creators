from . import db
from datetime import datetime, timezone
from werkzeug.security import check_password_hash


class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    refresh_token = db.Column(db.String(1001), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.now(timezone.utc))

    bookings = db.relationship("Booking", backref="user", lazy=True)

    def check_password(self, password):
        return check_password_hash(self.password, password)

    def to_dict(self):
        return {
            "id": self.id,
            "username": self.username,
            "created_at": (
                self.created_at.astimezone(timezone.utc)
                .isoformat()
                .replace("+00:00", "Z")
                if self.created_at
                else None
            ),
        }

    def __repr__(self):
        return f"<User id={self.id}, username={self.username}, password={self.password}, created_at={self.created_at}>"


class Room(db.Model):
    __tablename__ = "rooms"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), nullable=False)
    description = db.Column(db.String(255))
    picture = db.Column(db.String(255), nullable=True)
    price = db.Column(db.Numeric(10, 2), nullable=True)

    bookings = db.relationship("Booking", backref="room", lazy=True)

    services = db.relationship("Service", secondary="room_services", backref="rooms")

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "picture": self.picture,
            "price": float(self.price) if self.price is not None else None,
            "services": [s.to_dict() for s in self.services],
            "bookings": [b.to_dict() for b in self.bookings],
        }

    def to_dict_light(self):
        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "picture": self.picture,
            "price": float(self.price) if self.price is not None else None,
        }

    def __repr__(self):
        return f"<Room {self.name}>"


room_services = db.Table(
    "room_services",
    db.Column("room_id", db.Integer, db.ForeignKey("rooms.id"), primary_key=True),
    db.Column("service_id", db.Integer, db.ForeignKey("services.id"), primary_key=True),
)


class Service(db.Model):
    __tablename__ = "services"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), nullable=False)
    price = db.Column(db.Float, nullable=False)

    def to_dict(self):
        return {"id": self.id, "name": self.name, "price": self.price}

    def __repr__(self):
        return f"<Service {self.name}>"


booking_services = db.Table(
    "booking_services",
    db.Column("booking_id", db.Integer, db.ForeignKey("bookings.id"), primary_key=True),
    db.Column("service_id", db.Integer, db.ForeignKey("services.id"), primary_key=True),
)


class Booking(db.Model):
    __tablename__ = "bookings"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    room_id = db.Column(db.Integer, db.ForeignKey("rooms.id"), nullable=False)
    slot_time = db.Column(db.String(10), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.now(timezone.utc))
    date = db.Column(db.DateTime(timezone=True), nullable=False)

    services = db.relationship(
        "Service", secondary=booking_services, backref="bookings"
    )

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "room_id": self.room_id,
            "services": [s.to_dict() for s in self.services],
            "slot_time": self.slot_time,
            "date": (
                self.date.astimezone(timezone.utc).isoformat().replace("+00:00", "Z")
                if self.date
                else None
            ),
            "created_at": self.created_at.isoformat(),
        }

    def __repr__(self):
        return f"<Booking Room {self.room_id} User {self.user_id}>"

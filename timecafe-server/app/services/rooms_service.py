from app.models import Room


class RoomsService:
    @staticmethod
    def listRooms():
        return Room.query.all()

    @staticmethod
    def getRoom(roomId: int):
        return Room.query.get(roomId)

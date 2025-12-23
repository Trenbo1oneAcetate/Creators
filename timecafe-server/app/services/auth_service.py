from app import db
from app.models import User
from flask_jwt_extended import create_access_token, create_refresh_token
from werkzeug.security import generate_password_hash


class AuthService:
    @staticmethod
    def register(username: str, password: str):
        if User.query.filter_by(username=username).first():
            raise ValueError("Пользователь уже существует")
        hashedPassword = password = generate_password_hash(password)
        user = User(username=username, password=hashedPassword)
        db.session.add(user)
        db.session.commit()
        return user

    @staticmethod
    def login(username: str, password: str):
        user = User.query.filter_by(username=username).first()
        if not user or not user.check_password(password):
            raise ValueError("Неверный логин или пароль")

        access = create_access_token(identity=user.username)
        refresh = create_refresh_token(identity=user.username)
        user.refresh_token = refresh
        db.session.commit()
        return {
            "access_token": access,
            "refresh_token": refresh,
            "user": user.to_dict(),
        }

    @staticmethod
    def refresh(username: str, old_refresh: str):
        user = User.query.filter_by(username=username).first()
        if user.refresh_token != old_refresh:
            raise ValueError(
                "Сессия не найдена или недействительна. Возможно, она была скомпрометирована."
            )
        access = create_access_token(identity=user.username)
        refresh = create_refresh_token(identity=user.username)
        user.refresh_token = refresh
        db.session.commit()
        return {
            "access_token": access,
            "refresh_token": refresh,
            "user": user.to_dict(),
        }

    @staticmethod
    def logout(username: str, old_refresh: str):
        user = User.query.filter_by(username=username).first()
        if user.refresh_token != old_refresh:
            raise ValueError(
                "Сессия не найдена или недействительна. Возможно, она была скомпрометирована."
            )

        user.refresh_token = None
        db.session.commit()
        return

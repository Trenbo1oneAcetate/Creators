from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.services import AuthService


class AuthController:
    @staticmethod
    def register():
        data = request.get_json()
        try:
            user = AuthService.register(data["username"], data["password"])
            return jsonify({"message": "Регистрация успешна", "id": user.id}), 201
        except ValueError as e:
            return jsonify({"error": str(e)}), 400

    @staticmethod
    def login():
        data = request.get_json()
        try:
            tokens = AuthService.login(data["username"], data["password"])
            return jsonify(tokens), 200
        except ValueError as e:
            return jsonify({"error": str(e)}), 401

    @staticmethod
    @jwt_required(refresh=True)
    def refresh():
        try:
            username = get_jwt_identity()
            old_refresh = request.headers.get("Authorization", "").replace(
                "Bearer ", ""
            )
            tokens = AuthService.refresh(username, old_refresh)
            return jsonify(tokens), 200
        except ValueError as e:
            return jsonify({"error": str(e)}), 401

    @staticmethod
    @jwt_required(refresh=True)
    def logout():
        try:
            username = get_jwt_identity()
            old_refresh = request.headers.get("Authorization", "").replace(
                "Bearer ", ""
            )
            AuthService.logout(username, old_refresh)
            return jsonify({"message": "Вы вышли из системы"}), 200
        except ValueError as e:
            return jsonify({"error": str(e)}), 401

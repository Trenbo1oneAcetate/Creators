# seed.py
from app import create_app, db
from app.models import Room, Service
from datetime import datetime

app = create_app()

with app.app_context():
    # === Услуги ===
    services_data = [
        {"name": "PlayStation", "price": 100.0},
        {"name": "VR", "price": 200.0},
        {"name": "Karaoke", "price": 150.0},
    ]

    for s in services_data:
        service = Service.query.filter_by(name=s["name"]).first()
        if not service:
            service = Service(**s)
            db.session.add(service)

    db.session.commit()

    # === Залы ===
    rooms_data = [
        {
            "name": "Виртуальная реальность",
            "description": "Полное погружение в мир VR-игр и приключений. Зал оборудован современными шлемами и контроллерами для компании до 4 человек.",
            "picture": "/vr-zone.png",
            "price": 600,
        },
        {
            "name": "Караоке-зал",
            "description": "Поешь любимые хиты с друзьями или устрой дружеский конкурс. Зал оборудован профессиональной караоке-системой и уютными диванами.",
            "picture": "/karaoke-zone.png",
            "price": 300,
        },
        {
            "name": "Настольная зона",
            "description": "Коллекция настольных игр для компании до 6 человек. Идеально для вечеров с друзьями и новых знакомств.",
            "picture": "/nastol-zone.png",
            "price": 500,
        },
        {
            "name": "Чилл-зона",
            "description": "Уютный зал для отдыха, работы или непринужденного общения с друзьями. Книги, настольные игры и мягкая атмосфера создают идеальные условия для времяпрепровождения.",
            "picture": "/chill-zone.png",
            "price": 700,
        },
    ]

    for r in rooms_data:
        room = Room.query.filter_by(name=r["name"]).first()
        if not room:
            room = Room(
                name=r["name"],
                description=r["description"],
                picture=r["picture"],
                price=r["price"],
            )
            room.services = Service.query.all()
            db.session.add(room)

    db.session.commit()
    print("Инициализация залов и услуг завершена!")

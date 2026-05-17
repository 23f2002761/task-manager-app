from flask import Flask, request
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager,
create_access_token,
jwt_required,
get_jwt_identity
)

from flask_bcrypt import Bcrypt

from config import Config
from models import db, User, Task

app = Flask(__name__)

app.config.from_object(Config)

CORS(app)

db.init_app(app)

jwt = JWTManager(app)

bcrypt = Bcrypt(app)


@app.route("/")
def home():
    return {"message": "Backend running successfully"}


@app.route("/register", methods=["POST"])
def register():

    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    existing_user = User.query.filter_by(email=email).first()

    if existing_user:
        return {"message": "User already exists"}, 400

    hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")

    user = User(
        email=email,
        password=hashed_password
    )

    db.session.add(user)
    db.session.commit()

    return {"message": "User registered successfully"}, 201


@app.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    user = User.query.filter_by(email=email).first()

    if not user:
        return {"message": "Invalid email"}, 401

    is_correct = bcrypt.check_password_hash(user.password, password)

    if not is_correct:
        return {"message": "Invalid password"}, 401

    access_token = create_access_token(identity=str(user.id))

    return {
        "token": access_token,
        "email": user.email
    }, 200

@app.route("/tasks", methods=["POST"])
@jwt_required()
def create_task():

    user_id = get_jwt_identity()

    data = request.get_json()

    task = Task(
        title=data.get("title"),
        description=data.get("description"),
        status=data.get("status"),
        priority=data.get("priority"),
        due_date=data.get("due_date"),
        assigned_to=user_id
    )

    db.session.add(task)
    db.session.commit()

    return {
        "message": "Task created successfully"
    }, 201

@app.route("/tasks", methods=["GET"])
@jwt_required()
def get_tasks():

    user_id = get_jwt_identity()

    tasks = Task.query.filter_by(assigned_to=user_id).all()

    task_list = []

    for task in tasks:

        task_data = {
            "id": task.id,
            "title": task.title,
            "description": task.description,
            "status": task.status,
            "priority": task.priority,
            "due_date": task.due_date
        }

        task_list.append(task_data)

    return task_list, 200

@app.route("/tasks/<int:task_id>", methods=["DELETE"])
@jwt_required()
def delete_task(task_id):

    user_id = get_jwt_identity()

    task = Task.query.filter_by(
        id=task_id,
        assigned_to=user_id
    ).first()

    if not task:
        return {"message": "Task not found"}, 404

    db.session.delete(task)

    db.session.commit()

    return {
        "message": "Task deleted successfully"
    }, 200

with app.app_context():
    db.create_all()

if __name__ == "__main__":
    app.run(debug=True)
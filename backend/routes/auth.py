from flask import Blueprint, request, jsonify
from extensions import db
from models import User, Role
from flask_jwt_extended import create_access_token

bp = Blueprint('auth', __name__, url_prefix='/api/auth')


@bp.route('/register', methods=['POST'])
def register():
    data = request.json or {}
    email = data.get('email')
    password = data.get('password')
    name = data.get('full_name')
    if not email or not password:
        return jsonify({'msg': 'email and password required'}), 400
    if User.query.filter_by(email=email).first():
        return jsonify({'msg': 'user exists'}), 400
    user = User(email=email, full_name=name)
    user.set_password(password)
    # assign default role
    role = Role.query.filter_by(name='user').first()
    if not role:
        role = Role(name='user')
        db.session.add(role)
        db.session.commit()
    user.roles.append(role)
    db.session.add(user)
    db.session.commit()
    token = create_access_token(identity=user.id, additional_claims={'roles':[r.name for r in user.roles]})
    return jsonify({
        'access_token': token, 
        'user': {
            'id': user.id, 
            'email': user.email, 
            'full_name': user.full_name,
            'roles': [r.name for r in user.roles]
        }
    }), 201


@bp.route('/login', methods=['POST'])
def login():
    data = request.json or {}
    email = data.get('email')
    password = data.get('password')
    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return jsonify({'msg': 'invalid credentials'}), 401
    token = create_access_token(identity=user.id, additional_claims={'roles':[r.name for r in user.roles]})
    return jsonify({
        'access_token': token, 
        'user': {
            'id': user.id, 
            'email': user.email, 
            'full_name': user.full_name,
            'roles': [r.name for r in user.roles]
        }
    })

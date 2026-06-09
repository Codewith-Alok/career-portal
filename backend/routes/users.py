from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import User
from extensions import db

bp = Blueprint('users', __name__, url_prefix='/api/users')


@bp.route('/me', methods=['GET'])
@jwt_required()
def me():
    uid = get_jwt_identity()
    user = User.query.get(uid)
    if not user:
        return jsonify({'msg':'not found'}), 404
    return jsonify({'id':user.id,'email':user.email,'full_name':user.full_name})


@bp.route('/update', methods=['PUT'])
@jwt_required()
def update():
    uid = get_jwt_identity()
    user = User.query.get(uid)
    if not user:
        return jsonify({'msg':'not found'}), 404
    data = request.json or {}
    user.full_name = data.get('full_name', user.full_name)
    db.session.commit()
    return jsonify({'msg':'updated'})

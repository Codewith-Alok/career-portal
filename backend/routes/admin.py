from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt
from models import User, Role

bp = Blueprint('admin', __name__, url_prefix='/api/admin')


def admin_required(fn):
    @jwt_required()
    def wrapper(*args, **kwargs):
        claims = get_jwt()
        roles = claims.get('roles', [])
        if 'admin' not in roles:
            return jsonify({'msg':'admin required'}), 403
        return fn(*args, **kwargs)
    wrapper.__name__ = fn.__name__
    return wrapper


@bp.route('/users', methods=['GET'])
@admin_required
def users():
    users = User.query.all()
    return jsonify([{'id':u.id,'email':u.email,'full_name':u.full_name} for u in users])

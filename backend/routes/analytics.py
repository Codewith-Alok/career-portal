from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required
from models import User, Resume, Job

bp = Blueprint('analytics', __name__, url_prefix='/api/analytics')


@bp.route('/summary', methods=['GET'])
@jwt_required()
def summary():
    users = User.query.count()
    resumes = Resume.query.count()
    jobs = Job.query.count()
    return jsonify({'users': users, 'resumes': resumes, 'jobs': jobs})

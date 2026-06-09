from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import Job, Resume, User
from extensions import db
from services.recommendation import recommend_jobs_from_resume
from datetime import datetime

bp = Blueprint('jobs', __name__, url_prefix='/api/jobs')


@bp.route('/list', methods=['GET'])
def list_jobs():
    """Get all jobs with optional filtering"""
    try:
        # Get query parameters for filtering
        search = request.args.get('search', '')
        location = request.args.get('location', '')
        
        # Base query
        query = Job.query
        
        # Apply filters
        if search:
            query = query.filter(Job.title.ilike(f'%{search}%') | Job.description.ilike(f'%{search}%'))
        if location:
            query = query.filter(Job.location.ilike(f'%{location}%'))
        
        # Get jobs ordered by newest first
        jobs = query.order_by(Job.created_at.desc()).limit(50).all()
        
        result = [{
            'id': j.id,
            'title': j.title,
            'company': j.company,
            'location': j.location,
            'description': j.description,
            'salary': j.salary if hasattr(j, 'salary') else 'Not specified',
            'type': j.type if hasattr(j, 'type') else 'Full-time',
            'posted_date': j.created_at.strftime('%Y-%m-%d') if j.created_at else 'Recently',
            'logo_url': f"https://ui-avatars.com/api/?name={j.company}&background=6366f1&color=fff&size=128"
        } for j in jobs]
        
        return jsonify(result), 200
    except Exception as e:
        print(f"Error fetching jobs: {str(e)}")
        return jsonify({'error': str(e)}), 500


@bp.route('/seed', methods=['POST'])
def seed_jobs():
    """Add sample jobs to database (for testing)"""
    try:
        sample_jobs = [
            Job(
                title="Senior Frontend Developer",
                company="Tech Corp",
                location="Bangalore, India",
                description="We are looking for a Senior Frontend Developer with expertise in React, TypeScript, and modern web technologies. You will be responsible for building responsive and performant user interfaces.",
                salary="15-25 LPA",
                type="Full-time",
                created_at=datetime.utcnow()
            ),
            Job(
                title="Backend Engineer - Python",
                company="InnovateTech",
                location="Mumbai, India",
                description="Join our backend team to build scalable APIs and microservices. Experience with Python, Flask, and SQL databases required. Knowledge of AWS is a plus.",
                salary="12-20 LPA",
                type="Full-time",
                created_at=datetime.utcnow()
            ),
            Job(
                title="Full Stack Developer",
                company="StartupHub",
                location="Remote",
                description="Looking for a passionate Full Stack Developer to work on exciting projects. Should have experience with React, Node.js, and MongoDB.",
                salary="10-18 LPA",
                type="Remote",
                created_at=datetime.utcnow()
            ),
            Job(
                title="Data Scientist",
                company="Analytics Pro",
                location="Hyderabad, India",
                description="Seeking a Data Scientist with strong ML background. Experience with Python, TensorFlow, and data visualization tools required.",
                salary="18-30 LPA",
                type="Full-time",
                created_at=datetime.utcnow()
            ),
            Job(
                title="DevOps Engineer",
                company="Cloud Solutions",
                location="Pune, India",
                description="Looking for DevOps engineer with experience in Docker, Kubernetes, CI/CD pipelines, and cloud platforms (AWS/Azure).",
                salary="14-22 LPA",
                type="Full-time",
                created_at=datetime.utcnow()
            )
        ]
        
        # Add jobs to database
        for job in sample_jobs:
            db.session.add(job)
        
        db.session.commit()
        return jsonify({'message': f'Added {len(sample_jobs)} sample jobs'}), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@bp.route('/recommend/<int:resume_id>', methods=['GET'])
@jwt_required()
def recommend(resume_id):
    resume = Resume.query.get(resume_id)
    if not resume:
        return jsonify({'msg': 'resume not found'}), 404
    jobs = Job.query.all()
    recs = recommend_jobs_from_resume(resume.text, jobs, top_n=10)
    out = [{'id': j.id, 'title': j.title, 'company': j.company, 'location': j.location} for j in recs]
    return jsonify(out)
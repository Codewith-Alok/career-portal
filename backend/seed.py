"""Seed script to create default roles and sample jobs."""
from app import create_app
from extensions import db
from models import Role, User, Job

def seed():
    app = create_app()
    with app.app_context():
        db.create_all()
        if not Role.query.filter_by(name='user').first():
            db.session.add(Role(name='user'))
        if not Role.query.filter_by(name='admin').first():
            db.session.add(Role(name='admin'))
        # sample jobs
        if Job.query.count() == 0:
            jobs = [
                Job(title='Software Engineer', company='TechCorp', location='Remote', description='Backend development, Python, Flask'),
                Job(title='Frontend Engineer', company='Designify', location='New York, NY', description='React, Tailwind, animations'),
                Job(title='Data Scientist', company='InsightAI', location='San Francisco, CA', description='NLP, model building, Python')
            ]
            db.session.bulk_save_objects(jobs)
        # create sample admin user
        if not User.query.filter_by(email='admin@smartcareer.local').first():
            admin = User(email='admin@smartcareer.local', full_name='Admin User')
            admin.set_password('adminpass')
            admin_role = Role.query.filter_by(name='admin').first()
            if admin_role:
                admin.roles.append(admin_role)
            db.session.add(admin)
        db.session.commit()
        print('Seed completed')

if __name__ == '__main__':
    seed()

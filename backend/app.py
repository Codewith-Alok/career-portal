from flask import Flask, jsonify
from config import DevConfig
from extensions import db, jwt
from routes.auth import bp as auth_bp
from routes.users import bp as users_bp
from routes.resume import bp as resume_bp
from routes.jobs import bp as jobs_bp
from routes.admin import bp as admin_bp
from routes.analytics import bp as analytics_bp
import os
from flask_cors import CORS

def create_app(config_class=DevConfig):
    app = Flask(__name__)
    app.config.from_object(config_class)
    app.config['UPLOAD_DIR'] = os.path.join(os.path.dirname(__file__), 'uploads')
    
    # Create uploads directory if it doesn't exist
    os.makedirs(app.config['UPLOAD_DIR'], exist_ok=True)
    
    # Initialize extensions
    db.init_app(app)
    jwt.init_app(app)
    
    # CORS configuration - allow frontend
    CORS(app, resources={
        r"/*": {
            "origins": ["http://localhost:3000", "http://127.0.0.1:3000"],
            "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"]
        }
    })

    # Register blueprints
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(users_bp, url_prefix='/api/users')
    app.register_blueprint(resume_bp, url_prefix='/api/resume')
    
    from routes.ai import bp as ai_bp
    app.register_blueprint(ai_bp, url_prefix='/api/ai')
    
    app.register_blueprint(jobs_bp, url_prefix='/api/jobs')
    app.register_blueprint(admin_bp, url_prefix='/api/admin')
    app.register_blueprint(analytics_bp, url_prefix='/api/analytics')

    @app.errorhandler(404)
    def not_found(e):
        return jsonify({'msg': 'not found'}), 404

    @app.route('/')
    def index():
        return jsonify({'msg': 'Smart Career API', 'status': 'running'}), 200

    @app.route('/api/health')
    def health():
        return jsonify({'status': 'healthy'}), 200

    return app

app = create_app()

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        print("✅ Database tables created successfully!")
    
    print("🚀 Starting Smart Career API server...")
    print("📡 Listening on http://localhost:5000")
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)), debug=True)
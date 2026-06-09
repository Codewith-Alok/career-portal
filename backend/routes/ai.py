from flask import Blueprint, request, jsonify
from services.ai_service import analyze_text
from extensions import db
from models import Resume

bp = Blueprint('ai', __name__, url_prefix='/api/ai')


@bp.route('/analyze', methods=['POST'])
def analyze():
    data = request.json or {}
    text = data.get('text')
    resume_id = data.get('resume_id')
    if resume_id and not text:
        r = Resume.query.get(resume_id)
        if not r:
            return jsonify({'msg':'resume not found'}), 404
        text = r.text
    if not text:
        return jsonify({'msg':'text or resume_id required'}), 400
    result = analyze_text(text)
    return jsonify(result)

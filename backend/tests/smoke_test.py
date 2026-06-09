import os, sys
sys.path.append(os.path.dirname(os.path.dirname(__file__)))
from app import create_app

def run_smoke_tests():
    app = create_app()
    with app.app_context():
        client = app.test_client()
        r = client.get('/')
        print('GET / ->', r.status_code, r.get_json())

        # analytics may require no auth if seeded
        r2 = client.get('/api/analytics/summary')
        print('GET /api/analytics/summary ->', r2.status_code, r2.get_json())

        # login may fail depending on hashing backend; skip in smoke test
        print('Skipping login test (may require native hashing support)')

if __name__ == '__main__':
    run_smoke_tests()

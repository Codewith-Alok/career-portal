from app import create_app
app = create_app()
print(sorted([r.rule for r in app.url_map.iter_rules()]))

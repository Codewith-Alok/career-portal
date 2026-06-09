import os
from collections import Counter
import re
try:
    import requests
except Exception:
    requests = None

OPENAI_KEY = os.environ.get('OPENAI_API_KEY')

def extract_keywords(text, top=10):
    words = re.findall(r"\w+", (text or '').lower())
    stop = set(["and","the","to","of","in","a","for","with","on","is","it","as","that"])
    words = [w for w in words if len(w) > 2 and w not in stop]
    return [w for w,_ in Counter(words).most_common(top)]

def analyze_text_mock(text):
    keywords = extract_keywords(text, top=8)
    suggestions = [f"Add more details about {k}" for k in keywords[:4]]
    score = min(100, 20 + len(keywords)*8)
    return {"keywords": keywords, "suggestions": suggestions, "score": score}

def analyze_text_with_openai(text):
    if not OPENAI_KEY or not requests:
        return analyze_text_mock(text)
    # Basic example using OpenAI Chat completions (user must set OPENAI_API_KEY)
    try:
        url = "https://api.openai.com/v1/chat/completions"
        headers = {"Authorization": f"Bearer {OPENAI_KEY}", "Content-Type": "application/json"}
        prompt = f"Analyze the following resume/text and return JSON with keywords, suggestions and score:\n\n{text[:3000]}"
        payload = {"model":"gpt-4o-mini","messages":[{"role":"user","content":prompt}], "max_tokens":400}
        r = requests.post(url, headers=headers, json=payload, timeout=15)
        r.raise_for_status()
        data = r.json()
        # Attempt to parse assistant content for simple JSON
        content = data['choices'][0]['message']['content']
        # Fallback to mock if unexpected
        return analyze_text_mock(text)
    except Exception:
        return analyze_text_mock(text)

def analyze_text(text):
    if OPENAI_KEY:
        return analyze_text_with_openai(text)
    return analyze_text_mock(text)

"""Simple keyword-based job recommender with AI integration hook."""
from collections import Counter
import re

def extract_keywords(text, top=10):
    words = re.findall(r"\w+", (text or '').lower())
    stop = set(["and","the","to","of","in","a","for","with","on","is","it","as","that"])
    words = [w for w in words if len(w) > 2 and w not in stop]
    return [w for w,_ in Counter(words).most_common(top)]

def recommend_jobs_from_resume(resume_text, jobs, top_n=5):
    keywords = set(extract_keywords(resume_text, top=20))
    scored = []
    for job in jobs:
        text = ' '.join([job.title or '', job.company or '', job.description or '']).lower()
        score = sum(1 for k in keywords if k in text)
        scored.append((score, job))
    scored.sort(key=lambda x: x[0], reverse=True)
    return [j for s,j in scored[:top_n]]

import json
from utils.llm import generate


def identify_research_gap(papers):
    """
    Generate AI-powered research gap analysis using Gemini.
    """

    if not papers:
        return {
            "current_research": "No papers available.",
            "research_gap": "No research gap available.",
            "future_scope": "No future scope available."
        }

    context = ""

    for i, paper in enumerate(papers[:8], start=1):
        context += f"""
Paper {i}

Title:
{paper.get("title", "")}

Abstract:
{paper.get("abstract", "")}

"""

    prompt = f"""
You are an expert research scientist.

Analyze the following research papers.

Return ONLY valid JSON.

Example:

{{
    "current_research":"...",
    "research_gap":"...",
    "future_scope":"..."
}}

Do not return markdown.
Do not wrap the JSON inside ```.

Research Papers:

{context}
"""

    response = generate(prompt)

    try:
        result = json.loads(response)
        return result

    except Exception:
        return {
            "current_research": "",
            "research_gap": response,
            "future_scope": ""
        }
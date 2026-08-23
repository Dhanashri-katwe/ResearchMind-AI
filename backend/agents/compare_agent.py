from utils.llm import generate
import json


def compare_papers(paper1, paper2):

    prompt = f"""
You are an expert research scientist.

Compare the following two research papers.

Paper 1

Title:
{paper1["title"]}

Abstract:
{paper1["abstract"]}

Summary:
{paper1["summary"]}


Paper 2

Title:
{paper2["title"]}

Abstract:
{paper2["abstract"]}

Summary:
{paper2["summary"]}


Return ONLY a valid JSON object.

Do NOT use Markdown.
Do NOT wrap the JSON inside ```json.
Do NOT add explanations.

Return JSON in this exact format:

{{
    "objective": {{
        "paper1": "...",
        "paper2": "..."
    }},
    "methodology": {{
        "paper1": "...",
        "paper2": "..."
    }},
    "strengths": {{
        "paper1": "...",
        "paper2": "..."
    }},
    "limitations": {{
        "paper1": "...",
        "paper2": "..."
    }},
    "novelty": {{
        "paper1": "...",
        "paper2": "..."
    }},
    "best_use_case": {{
        "paper1": "...",
        "paper2": "..."
    }},
    "similarity_score": 85,
    "recommended_paper": "Paper 1",
    "overall_verdict": "..."
}}
"""

    response = generate(prompt)

    response = response.strip()

    if response.startswith("```json"):
        response = response.replace("```json", "", 1)

    if response.startswith("```"):
        response = response.replace("```", "", 1)

    if response.endswith("```"):
        response = response[:-3]

    response = response.strip()

    try:

        result = json.loads(response)

        result["paper1_title"] = paper1["title"]
        result["paper2_title"] = paper2["title"]

        return result

    except Exception as e:

        print("JSON Parse Error:", e)
        print(response)

        return {
            "paper1_title": paper1["title"],
            "paper2_title": paper2["title"],
            "overall_verdict": "Failed to parse AI response."
        }
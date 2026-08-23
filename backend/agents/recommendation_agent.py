from utils.llm import generate


def recommend_topics(papers):

    context = ""

    for paper in papers[:8]:
        context += f"""
Title: {paper.get('title', '')}

Abstract:
{paper.get('abstract', '')}

"""

    prompt = f"""
You are an AI research assistant.

Read the following research paper titles and abstracts.

Identify the 10 most relevant research topics.

Rules:
- Return only research topics.
- One topic per line.
- 2 to 5 words per topic.
- No numbering.
- No explanations.
- Remove duplicates.
- Do not include author names, universities, conference names, datasets, countries, or numbers.

Research Papers:

{context}
"""

    result = generate(prompt)

    topics = []

    for line in result.split("\n"):
        topic = line.strip("-• ").strip()

        if topic and topic not in topics:
            topics.append(topic)

    return topics[:10]
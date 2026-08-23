from agents.recommendation_agent import recommend_topics


def get_recommendations(papers):

    recommendations = recommend_topics(papers)

    return {
        "recommended_topics": recommendations
    }
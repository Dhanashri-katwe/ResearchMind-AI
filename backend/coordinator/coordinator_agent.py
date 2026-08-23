from services.search_service import search_papers
from services.recommendation_service import get_recommendations
from services.research_gap_service import analyze_gap
from services.trend_service import get_trends
from agents.summarizer_agent import summarize_text
from services.history_service import save_search


def run_research_pipeline(
    db,
    query,
    user_id=None
):

    # =====================================================
    # SAVE SEARCH HISTORY ONLY FOR LOGGED-IN USERS
    # =====================================================

    if user_id is not None:

        try:
            save_search(
                db=db,
                user_id=user_id,
                query=query
            )

        except Exception as e:
            print(
                "History save failed:",
                str(e)
            )


    # =====================================================
    # SEARCH ARXIV
    # =====================================================

    papers = search_papers(query)

    print("=" * 50)
    print("Coordinator Agent Started")
    print("Query:", query)
    print(
        "Number of papers found:",
        len(papers)
    )
    print("=" * 50)


    # =====================================================
    # NO PAPERS FOUND
    # =====================================================

    if not papers:

        print(
            "No papers found. Returning empty result."
        )

        return {
            "query": query,
            "papers": [],
            "recommended_topics": [],
            "research_gap": {
                "research_gap":
                    "No research gap available."
            },
            "trend": {}
        }


    # =====================================================
    # SUMMARIZE PAPERS
    # =====================================================

    summarized_papers = []

    for i, paper in enumerate(papers):

        print(
            f"Processing Paper {i + 1}: "
            f"{paper['title']}"
        )

        try:

            summary = summarize_text(
                paper["abstract"]
            )

        except Exception as e:

            print(
                "Summarization Error:",
                str(e)
            )

            summary = "Summary unavailable."


        summarized_papers.append({

            "title":
                paper.get("title", ""),

            "authors":
                paper.get("authors", []),

            "year":
                paper.get("year", ""),

            "url":
                paper.get("url", ""),

            "abstract":
                paper.get("abstract", ""),

            "summary":
                summary

        })


    # =====================================================
    # RECOMMENDATIONS
    # =====================================================

    try:

        recommendations = get_recommendations(
            summarized_papers
        )

    except Exception as e:

        print(
            "Recommendation Error:",
            str(e)
        )

        recommendations = {
            "recommended_topics": []
        }


    # =====================================================
    # RESEARCH GAP
    # =====================================================

    try:

        gap = analyze_gap(
            summarized_papers
        )

    except Exception as e:

        print(
            "Research Gap Error:",
            str(e)
        )

        gap = {
            "research_gap":
                "Research gap unavailable."
        }


    # =====================================================
    # RESEARCH TRENDS
    # =====================================================

    try:

        trends = get_trends(
            summarized_papers
        )

    except Exception as e:

        print(
            "Trend Error:",
            str(e)
        )

        trends = {}


    # =====================================================
    # FINAL RESULT
    # =====================================================

    result = {

        "query": query,

        "papers": summarized_papers,

        "recommended_topics":
            recommendations.get(
                "recommended_topics",
                []
            ),

        "research_gap":
            gap,

        "trend":
            trends
    }


    print("=" * 50)
    print(
        "Coordinator Finished Successfully"
    )

    print(
        "Returning",
        len(summarized_papers),
        "papers"
    )

    print("=" * 50)


    # THIS IS CRITICAL
    return result
from collections import Counter


def analyze_trends(papers):
    """
    Analyze publication year trends from the current search results.
    """

    years = []

    for paper in papers:
        year = paper.get("year")

        if year:
            years.append(str(year))

    trend = Counter(years)

    # Return years sorted in ascending order
    return dict(sorted(trend.items()))
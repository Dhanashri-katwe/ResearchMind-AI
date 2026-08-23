import time
import requests
import xml.etree.ElementTree as ET


# =========================================================
# ARXIV API
# =========================================================

ARXIV_URL = "https://export.arxiv.org/api/query"


# =========================================================
# CACHE
# =========================================================

CACHE = {}


# =========================================================
# REQUEST CONTROL
# =========================================================

MIN_REQUEST_INTERVAL = 15

_last_request_time = 0


# =========================================================
# SEARCH PAPERS
# =========================================================

def search_papers(query: str, limit: int = 10):

    global _last_request_time

    query = query.strip()

    if not query:
        return []


    # =====================================================
    # CACHE
    # =====================================================

    cache_key = f"{query.lower()}_{limit}"

    if cache_key in CACHE:

        print("=" * 60)
        print("Returning cached arXiv results")
        print("Query:", query)
        print("=" * 60)

        return CACHE[cache_key]


    # =====================================================
    # WAIT BEFORE REQUEST
    # =====================================================

    elapsed = time.time() - _last_request_time

    if elapsed < MIN_REQUEST_INTERVAL:

        wait_time = MIN_REQUEST_INTERVAL - elapsed

        print(
            f"Waiting {wait_time:.1f} seconds "
            "before contacting arXiv..."
        )

        time.sleep(wait_time)


    # =====================================================
    # PARAMETERS
    # =====================================================

    params = {

        "search_query": f"all:{query}",

        "start": 0,

        "max_results": limit,

    }


    # =====================================================
    # USER AGENT
    # =====================================================

    headers = {

        "User-Agent":
    "ResearchMindAI/1.0 (mailto:dhanashrikatwe@gmail.com)",

        "Accept":
            "application/atom+xml",

    }


    print("=" * 60)
    print("Searching arXiv...")
    print("Query:", query)
    print("Requested papers:", limit)
    print("=" * 60)


    # =====================================================
    # REQUEST
    # =====================================================

    try:

        _last_request_time = time.time()

        response = requests.get(

            ARXIV_URL,

            params=params,

            headers=headers,

            timeout=45,

        )


        print(
            "arXiv HTTP Status:",
            response.status_code
        )


    except requests.exceptions.Timeout:

        print(
            "ERROR: arXiv request timed out."
        )

        return []


    except requests.exceptions.ConnectionError as e:

        print(
            "ERROR: Could not connect to arXiv."
        )

        print(e)

        return []


    except requests.exceptions.RequestException as e:

        print(
            "ERROR: arXiv request failed."
        )

        print(e)

        return []


    # =====================================================
    # RATE LIMIT
    # =====================================================

    if response.status_code == 429:

        print("=" * 60)

        print(
            "ARXIV RATE LIMIT (429)"
        )

        print(
            "The request was rejected by arXiv."
        )

        print(
            "Do NOT immediately retry."
        )

        print("=" * 60)

        return []


    # =====================================================
    # OTHER HTTP ERRORS
    # =====================================================

    if response.status_code != 200:

        print("=" * 60)

        print(
            "Unexpected arXiv HTTP status:",
            response.status_code
        )

        print("=" * 60)

        return []


    # =====================================================
    # PARSE XML
    # =====================================================

    try:

        root = ET.fromstring(
            response.text
        )

    except ET.ParseError as e:

        print(
            "ERROR: XML Parse Error"
        )

        print(e)

        return []


    # =====================================================
    # NAMESPACE
    # =====================================================

    namespace = {

        "atom":
            "http://www.w3.org/2005/Atom"

    }


    papers = []


    # =====================================================
    # EXTRACT PAPERS
    # =====================================================

    entries = root.findall(
        "atom:entry",
        namespace
    )


    for entry in entries:


        # -------------------------------------------------
        # TITLE
        # -------------------------------------------------

        title = entry.find(
            "atom:title",
            namespace
        )


        # -------------------------------------------------
        # ABSTRACT
        # -------------------------------------------------

        summary = entry.find(
            "atom:summary",
            namespace
        )


        # -------------------------------------------------
        # PUBLISHED
        # -------------------------------------------------

        published = entry.find(
            "atom:published",
            namespace
        )


        # -------------------------------------------------
        # ID
        # -------------------------------------------------

        paper_id = entry.find(
            "atom:id",
            namespace
        )


        # -------------------------------------------------
        # AUTHORS
        # -------------------------------------------------

        authors = []


        for author in entry.findall(
            "atom:author",
            namespace
        ):

            name = author.find(
                "atom:name",
                namespace
            )


            if (
                name is not None
                and name.text
            ):

                authors.append(
                    name.text.strip()
                )


        # -------------------------------------------------
        # PAPER OBJECT
        # -------------------------------------------------

        paper = {

            "title":

                title.text.strip()

                if (
                    title is not None
                    and title.text
                )

                else "",


            "authors":

                authors,


            "year":

                published.text[:4]

                if (
                    published is not None
                    and published.text
                )

                else "",


            "abstract":

                summary.text.strip()

                if (
                    summary is not None
                    and summary.text
                )

                else "",


            "url":

                paper_id.text.strip()

                if (
                    paper_id is not None
                    and paper_id.text
                )

                else "",

        }


        papers.append(paper)


    # =====================================================
    # CACHE RESULTS
    # =====================================================

    CACHE[cache_key] = papers


    # =====================================================
    # FINAL OUTPUT
    # =====================================================

    print("=" * 60)

    print(
        f"TOTAL PAPERS FOUND: {len(papers)}"
    )

    print("=" * 60)


    return papers
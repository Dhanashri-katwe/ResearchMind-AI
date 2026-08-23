def search_papers(query: str):

    return {
        "query": query,
        "papers": [
            {
                "title": "Attention Is All You Need",
                "authors": [
                    "Ashish Vaswani",
                    "Noam Shazeer"
                ],
                "year": 2017,
                "abstract": "Transformer architecture for sequence modelling."
            },
            {
                "title": "BERT",
                "authors": [
                    "Jacob Devlin"
                ],
                "year": 2018,
                "abstract": "Bidirectional Transformer for NLP."
            }
        ]
    }
# backend/tools.py
from langchain.tools import tool # type: ignore
from tavily import TavilyClient  # type: ignore
from bs4 import BeautifulSoup # type: ignore

from dotenv import load_dotenv

import requests
import os

# ---------------------------------------------------
# LOAD ENV
# ---------------------------------------------------

load_dotenv()

# ---------------------------------------------------
# TAVILY CLIENT
# ---------------------------------------------------

tavily = TavilyClient(
    api_key=os.getenv("TAVILY_API_KEY")
)

# ---------------------------------------------------
# WEB SEARCH TOOL
# ---------------------------------------------------

@tool
def web_search(query: str) -> str:
    """
    Search the web for recent and reliable information.
    Returns titles, URLs, and snippets.
    """

    try:

        results = tavily.search(
            query=query,
            search_depth="advanced",
            max_results=5
        )

        formatted_results = []

        for item in results["results"]:

            title = item.get("title", "No Title")
            url = item.get("url", "")
            content = item.get("content", "")

            formatted_results.append(
                f"""
TITLE: {title}

URL: {url}

CONTENT:
{content}
"""
            )

        return "\n\n".join(formatted_results)

    except Exception as e:
        return f"Web search error: {str(e)}"


# ---------------------------------------------------
# SCRAPE WEB PAGE TOOL
# ---------------------------------------------------

@tool
def scrape_web_page(url: str) -> str:
    """
    Scrape and extract readable text content
    from a webpage.
    """

    try:

        headers = {
            "User-Agent": "Mozilla/5.0"
        }

        response = requests.get(
            url,
            headers=headers,
            timeout=15
        )

        soup = BeautifulSoup(
            response.text,
            "html.parser"
        )

        # remove scripts/styles
        for tag in soup(["script", "style", "noscript"]):
            tag.decompose()

        paragraphs = soup.find_all("p")

        text = "\n".join(
            p.get_text(strip=True)
            for p in paragraphs
        )

        # limit huge pages
        text = text[:12000]

        if not text:
            return "No readable content found."

        return text

    except Exception as e:
        return f"Scraping error: {str(e)}"


# ---------------------------------------------------
# EXTRACT URL TOOL
# ---------------------------------------------------

@tool
def extract_first_url(search_text: str) -> str:
    """
    Extract first URL from search results.
    """

    import re

    urls = re.findall(
        r"https?://[^\s]+",
        search_text
    )

    if urls:
        return urls[0]

    return "No URL found."


# ---------------------------------------------------
# TEST
# ---------------------------------------------------

if __name__ == "__main__":

    result = web_search.invoke(
        "Latest research on multi-agent AI systems"
    )

    print(result)

    scrape = scrape_web_page.invoke(
        "https://en.wikipedia.org/wiki/Multi-agent_system"
    )

    print(scrape[:1000])
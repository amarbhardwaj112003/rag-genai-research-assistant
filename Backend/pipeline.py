from agents import build_search_agent, build_reader_agent, writer_chain, critic_chain

def run_research_pipeline(topic: str) -> dict:

    logs = []
    state = {}

    # ----------------------------
    # SEARCH AGENT
    # ----------------------------
    logs.append("🔎 Search Agent Started")

    search_agent = build_search_agent()

    # Executes seamlessly against the modern LangGraph prebuilt structure
    search_result = search_agent.invoke({
        "messages": [
            {
                "role": "user", 
                "content": f"Find recent, reliable and detailed information about: {topic}"
            }
        ]
    })

    # Extracts the string response from the final message block in the graph state history
    search_output = search_result["messages"][-1].content
    state["search_results"] = search_output

    logs.append("✔ Search Agent Completed")

    # ----------------------------
    # READER AGENT
    # ----------------------------
    logs.append("📖 Reader Agent Started")

    reader_agent = build_reader_agent()

    reader_result = reader_agent.invoke({
        "messages": [
            {
                "role": "user", 
                "content": f"Based on this search result about '{topic}', extract and summarize the most relevant web content.\n\nSEARCH:\n{search_output[:400]}"
            }
        ]
    })

    reader_output = reader_result["messages"][-1].content
    state["reader_results"] = reader_output

    logs.append("✔ Reader Agent Completed")

    # ----------------------------
    # WRITER
    # ----------------------------
    logs.append("✍ Writer Started")

    combined = f"""
SEARCH RESULTS:
{search_output}

SCRAPED CONTENT:
{reader_output}
"""

    report = writer_chain.invoke({
        "topic": topic,
        "research": combined
    })

    state["report"] = str(report)

    logs.append("✔ Writer Completed")

    # ----------------------------
    # CRITIC
    # ----------------------------
    logs.append("🧠 Critic Started")

    feedback = critic_chain.invoke({
        "report": report
    })

    state["feedback"] = str(feedback)

    logs.append("✔ Critic Completed")

    state["logs"] = logs

    return state
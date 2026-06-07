import os
from dotenv import load_dotenv
from langchain_ollama import ChatOllama
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.messages import AIMessage

from tools import web_search, scrape_web_page

load_dotenv()

# ==========================================
# LOCAL TINYLLAMA CONFIGURATION
# ==========================================
llm = ChatOllama(
    model="tinyllama",
    temperature=0
)

# TinyLlama needs clear instructions. We ask it to output a simple structural response.
TINYLLAMA_REACT_PROMPT = """You are a precise, step-by-step AI research specialist.
Analyze the user request and think about what information is missing.

Your available tools are: {tool_name}

Follow this exact structure:
Thought: Describe what you need to look up.
Final Answer: Provide the summarized research findings clearly.
"""

# ==========================================
# SEARCH AGENT (Mimics LangGraph Output State)
# ==========================================
def build_search_agent():
    prompt = ChatPromptTemplate.from_messages([
        ("system", TINYLLAMA_REACT_PROMPT.format(tool_name="web_search")),
        ("human", "{messages}")
    ])
    
    # We map the chain output into the structure pipeline.py expects: {"messages": [AIMessage]}
    chain = (
        prompt 
        | llm 
        | StrOutputParser() 
        | (lambda text: {"messages": [AIMessage(content=text)]})
    )
    return chain

# ==========================================
# READER AGENT (Mimics LangGraph Output State)
# ==========================================
def build_reader_agent():
    prompt = ChatPromptTemplate.from_messages([
        ("system", TINYLLAMA_REACT_PROMPT.format(tool_name="scrape_web_page")),
        ("human", "{messages}")
    ])
    
    chain = (
        prompt 
        | llm 
        | StrOutputParser() 
        | (lambda text: {"messages": [AIMessage(content=text)]})
    )
    return chain

# ==========================================
# WRITER CHAIN
# ==========================================
writer_prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        "You are an expert research writer."
    ),
    (
        "human",
        """
Topic: {topic}

Research Data:
{research}

Write a professional research report.
"""
    )
])

writer_chain = writer_prompt | llm | StrOutputParser()

# ==========================================
# CRITIC CHAIN
# ==========================================
critic_prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        "You are a research critic."
    ),
    (
        "human",
        """
Review this report:

{report}
"""
    )
])

critic_chain = critic_prompt | llm | StrOutputParser()
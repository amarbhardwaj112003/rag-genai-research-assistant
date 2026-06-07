import ollama

class LocalLLM:
    def __init__(self, model_name: str = "tinyllama"):
        self.model_name = model_name
        print(f"✅ LocalLLM initialized with model: {self.model_name}")

        self.system_prompt = (
            "You are an expert enterprise AI assistant. "
            "Answer ONLY using the provided context. "
            "Be precise, professional, and concise. "
            'If the answer is not in the context, say: "I could not find relevant information in the documents."'
        )

    def generate_answer(self, query: str, context: str) -> str:
        """Generates answer using Ollama."""
        try:
            prompt = f"""Context:
{context}

Question: {query}

Answer:"""

            response = ollama.chat(
                model=self.model_name,
                messages=[
                    {"role": "system", "content": self.system_prompt},
                    {"role": "user", "content": prompt}
                ],
                options={
                    "temperature": 0.7,
                    "num_ctx": 4096,
                }
            )

            return response["message"]["content"].strip()

        except Exception as e:
            print(f"❌ LLM Error: {e}")
            return "Sorry, I encountered an error processing your request. Please try again."


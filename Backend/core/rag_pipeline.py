import os
from core.loader import DocumentLoader
from core.splitter import TextSplitter
from core.embeddings import EmbeddingModel
from core.vectordb import VectorDB
from core.llm import LocalLLM

class EnterpriseRAG:
    def __init__(self, llm_model: str = "tinyllama"):
        self.loader = DocumentLoader()
        self.splitter = TextSplitter()
        self.embedder = EmbeddingModel()
        self.vectordb = VectorDB()
        self.llm = LocalLLM(model_name=llm_model)

        print(f"✅ EnterpriseRAG initialized with model: {llm_model}")

    def build_knowledge_base(self, upload_dir: str):
        all_chunks = []
        
        if not os.path.exists(upload_dir):
            raise FileNotFoundError(f"Upload directory '{upload_dir}' does not exist.")

        # Gather all non-hidden asset files to support flexible formats (.pdf, .txt, .md, etc.)
        all_files = [f for f in os.listdir(upload_dir) if not f.startswith(".")]
        print(f"📁 Found {len(all_files)} target file(s) for knowledge base processing")

        for filename in all_files:
            path = os.path.join(upload_dir, filename)
            print(f"📄 Processing: {filename}")

            try:
                # Dynamically routes parsing through our upgraded DocumentLoader matrix
                pages = self.loader.load_document(path)
                print(f"   → Loaded {len(pages)} source layout pages/segments")

                if not pages:
                    continue

                chunks = self.splitter.split_documents(pages, filename)
                print(f"   → Split into {len(chunks)} chunks")

                all_chunks.extend(chunks)
            except Exception as e:
                print(f"   ❌ Error with {filename}: {e}")

        if not all_chunks:
            print("❌ No chunks extracted. Check loader/splitter output files.")
            return

        print(f"✅ Total processed knowledge base chunks: {len(all_chunks)}")

        texts = [chunk["text"] for chunk in all_chunks]
        embeddings = self.embedder.encode(texts)

        self.vectordb.create_index(embeddings, all_chunks)
        self.vectordb.save()
        loaded = self.vectordb.load()

        print(f"✅ Index built & loaded: {loaded} | Chunks: {len(all_chunks)}")

    def load_knowledge_base(self) -> bool:
        return self.vectordb.load()

    def ask(self, query: str) -> dict:
        """Main method to answer questions using vector retrieval mechanisms"""
        try:
            bge_query_prefix = f"Represent this sentence for searching relevant passages: {query}"
            query_embedding = self.embedder.encode([bge_query_prefix])[0]

            results = self.vectordb.search(query_embedding)

            context = "\n\n".join([item["text"] for item in results]) if results else ""

            answer = self.llm.generate_answer(query, context)

            return {
                "answer": answer,
                "sources": results if results else []
            }

        except Exception as e:
            print(f"❌ Error in ask(): {e}")
            return {
                "answer": "Sorry, I encountered an error processing your request.",
                "sources": []
            }
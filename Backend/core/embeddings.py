from sentence_transformers import SentenceTransformer

class EmbeddingModel:

    def __init__(self, model_name: str = "BAAI/bge-small-en-v1.5"):
        # Initializing the model. It automatically detects GPU (CUDA/MPS) if available!
        self.model = SentenceTransformer(model_name)

    def encode(self, texts: list[str]) -> list:
        """
        Encodes a list of texts into normalized embeddings.
        
        Note: BGE models work best with a retrieval instruction for the queries, 
        but for standard document chunk embedding, passing raw text is perfect.
        """
        return self.model.encode(
            texts,
            normalize_embeddings=True,
            show_progress_bar=False,
            convert_to_numpy=True  # Readies data for vector DBs like FAISS or Chroma
        )
import faiss
import pickle
import numpy as np
from pathlib import Path

class VectorDB:
    def __init__(self):
        self.index = None
        self.metadata = []
        self.index_path = "data/faiss/index.bin"
        self.meta_path = "data/metadata/meta.pkl"

    def create_index(self, embeddings: list | np.ndarray, metadata: list[dict]):
        """Create FAISS index using Cosine Similarity"""
        embeddings = np.array(embeddings).astype("float32")
        dimension = embeddings.shape[1]

        self.index = faiss.IndexFlatIP(dimension)
        self.index.add(embeddings)
        self.metadata = metadata.copy()  # Important: copy to avoid reference issues

        print(f"✅ FAISS index created with {len(metadata)} chunks (dim={dimension})")

    def save(self):
        """Save index and metadata"""
        try:
            Path("data/faiss").mkdir(parents=True, exist_ok=True)
            Path("data/metadata").mkdir(parents=True, exist_ok=True)

            faiss.write_index(self.index, self.index_path)
            
            with open(self.meta_path, "wb") as f:
                pickle.dump(self.metadata, f)

            print(f"✅ Index saved: {len(self.metadata)} chunks")
            return True
        except Exception as e:
            print(f"❌ Save failed: {e}")
            return False

    def load(self) -> bool:
        """Load index and metadata"""
        try:
            if Path(self.index_path).exists() and Path(self.meta_path).exists():
                self.index = faiss.read_index(self.index_path)
                
                with open(self.meta_path, "rb") as f:
                    self.metadata = pickle.load(f)

                print(f"✅ Index loaded successfully: {self.index.ntotal} vectors")
                return True
            else:
                print("⚠️ Index files not found")
                return False
        except Exception as e:
            print(f"❌ Load error: {e}")
            return False

    def search(self, query_embedding: list | np.ndarray, top_k: int = 5) -> list[dict]:
        if self.index is None:
            raise ValueError("Index has not been initialized or loaded yet.")

        query_embedding = np.array([query_embedding]).astype("float32")
        
        scores, indices = self.index.search(query_embedding, top_k)
        results = []

        for score, idx in zip(scores[0], indices[0]):
            if idx == -1:
                continue
            item = self.metadata[int(idx)].copy()
            item["score"] = float(score)
            results.append(item)

        return results
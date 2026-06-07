from langchain_text_splitters import RecursiveCharacterTextSplitter

class TextSplitter:

    def __init__(self, chunk_size: int = 1000, chunk_overlap: int = 200):
        # Made these parameters configurable with your defaults
        self.splitter = RecursiveCharacterTextSplitter(
            chunk_size=chunk_size,
            chunk_overlap=chunk_overlap,
            length_function=len,
            is_separator_regex=False
        )

    def split_documents(self, pages: list[dict], filename: str) -> list[dict]:
        chunks = []

        for page in pages:
            split_texts = self.splitter.split_text(page["text"])

            for chunk in split_texts:
                chunks.append({
                    "text": chunk,
                    "page": page["page"],
                    "source": filename
                })

        return chunks
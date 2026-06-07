import fitz
from pathlib import Path

class DocumentLoader:

    def load_pdf(self, file_path: str | Path) -> list[dict]:
        """Loads a PDF file and extracts text page by page."""
        doc = fitz.open(str(file_path))
        pages = []

        for page_num in range(len(doc)):
            page = doc.load_page(page_num)
            text = page.get_text()

            # Only append if the page actually contains text
            if text.strip():
                pages.append({
                    "page": page_num + 1,
                    "text": text
                })

        doc.close()  # Good practice to close the document when done
        return pages

    def load_text(self, file_path: str | Path) -> list[dict]:
        """Loads raw text, markdown, or text-delimited files safely."""
        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
            text = f.read()
        
        if text.strip():
            return [{"page": 1, "text": text}]
        return []

    def load_document(self, file_path: str | Path) -> list[dict]:
        """Dynamic routing matrix handler depending on file extension."""
        path = Path(file_path)
        ext = path.suffix.lower()
        
        if ext == ".pdf":
            return self.load_pdf(path)
        elif ext in [".txt", ".md", ".csv", ".json"]:
            return self.load_text(path)
        else:
            print(f"⚠️ Unsupported file type ignored: {ext}")
            return []
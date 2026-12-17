let allBooks = [];

async function loadBooks() {
  try {
    const response = await fetch("books.json");
    allBooks = await response.json();
    renderBooks(allBooks);
  } catch (err) {
    document.getElementById("books-list").innerHTML = "<p>Books load nahi ho sakin.</p>";
  }
}

function renderBooks(books) {
  const container = document.getElementById("books-list");
  if (!books.length) {
    container.innerHTML = "<p>Koi book nahi mili.</p>";
    return;
  }

  container.innerHTML = books.map(book => `
    <div class="book-card">
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Category:</strong> ${book.category} | <strong>Region:</strong> ${book.region}</p>
      <p><strong>Status:</strong> ${book.pdfStatus}</p>
      <a href="${book.storeUrl}" target="_blank" rel="noopener">Visit ${book.storeName}</a>
    </div>
  `).join("");
}

document.getElementById("search-input").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase().trim();
  const filtered = allBooks.filter(b =>
    b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
  );
  renderBooks(filtered);
});

loadBooks();
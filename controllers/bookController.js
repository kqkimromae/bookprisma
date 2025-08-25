import prisma from "../lib/prisma.js";

// CREATE Book
export const createBook = async (req, res) => {
  const { title, author, published_year } = req.body;
  try {
    const book = await prisma.book.create({
      data: {
        title,
        author,
        publishedYear: published_year, // ต้องตรงกับ schema.prisma
      },
    });
    res.status(201).json(book);
  } catch (error) {
    console.error("Error creating book:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// UPDATE Book
export const updateBook = async (req, res) => {
  const { id } = req.params;
  const { title, author, published_year } = req.body;

  try {
    const book = await prisma.book.update({
      where: { id: Number(id) },
      data: {
        title,
        author,
        publishedYear: published_year,
      },
    });
    res.json(book);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Book not found" });
    }
    console.error("Error updating book:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// DELETE Book
export const deleteBook = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.book.delete({
      where: { id: Number(id) },
    });
    res.json({ message: "Book deleted successfully" });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Book not found" });
    }
    console.error("Error deleting book:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// GET All Books
export const getBooks = async (req, res) => {
  try {
    const books = await prisma.book.findMany();
    res.json(books);
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// GET Book by ID
export const getBookById = async (req, res) => {
  const { id } = req.params;

  try {
    const book = await prisma.book.findUnique({
      where: { id: Number(id) },
    });

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(book);
  } catch (error) {
    console.error("Error fetching book by ID:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

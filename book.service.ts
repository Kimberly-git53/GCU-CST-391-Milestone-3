import { pool } from '../db';
import { Book } from '../model/book.model';

// SQL queries to interact with the books table in the database
export const getAllBooks = async () => {
  const [rows] = await pool.query('SELECT * FROM books');
  return rows;
};

// Get a single book by ID
export const getBook = async (id: number) => {
  const [rows]: any = await pool.query('SELECT * FROM books WHERE id = ?', [id]);
  return rows[0];
};

// Create a new book in the database and return the created book
export const createBook = async (book: Book) => {
  const [result]: any = await pool.query(
    `INSERT INTO books (title, author, genre, published_year, isbn, description)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [book.title, book.author, book.genre, book.published_year, book.isbn, book.description]
  );
  return getBook(result.insertId);
};

// Update an existing book by ID and return the updated book
export const updateBook = async (id: number, book: Book) => {
  await pool.query(
    `UPDATE books SET title=?, author=?, genre=?, published_year=?, isbn=?, description=?
     WHERE id=?`,
    [book.title, book.author, book.genre, book.published_year, book.isbn, book.description, id]
  );
  return getBook(id);
};

// Delete a book by ID 
export const deleteBook = async (id: number) => {
  const [result]: any = await pool.query('DELETE FROM books WHERE id = ?', [id]);
  return result.affectedRows > 0;
};
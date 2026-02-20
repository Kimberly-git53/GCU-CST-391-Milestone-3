import { Request, Response } from 'express';
import * as BookService from '../services/book.service';

// Pull all books from the database and return as JSON
export const getBooks = async (req: Request, res: Response) => {
  const books = await BookService.getAllBooks();
  res.json(books);
};

// Get a single book by ID and return as JSON
export const getBookById = async (req: Request, res: Response) => {
  const book = await BookService.getBook(Number(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
};

// Create a new book in the database and return the created book as JSON
export const createBook = async (req: Request, res: Response) => {
  const newBook = await BookService.createBook(req.body);
  res.status(201).json(newBook);
};

// Update an existing book by ID and return the updated book as JSON
export const updateBook = async (req: Request, res: Response) => {
  const updated = await BookService.updateBook(Number(req.params.id), req.body);
  res.json(updated);
};

// Delete a book by ID and return a 204 No Content status if successful
export const deleteBook = async (req: Request, res: Response) => {
  const deleted = await BookService.deleteBook(Number(req.params.id));
  if (!deleted) return res.status(404).json({ message: 'Book not found' });
  res.status(204).send();
};
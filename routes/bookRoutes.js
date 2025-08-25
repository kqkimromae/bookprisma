// const express = require('express'); 
import express from  'express';
const router = express.Router(); 
// const bookController = require('../controllers/bookController'); 
// import * as bookController from '../controllers/bookController.js';
import { createBook, updateBook, deleteBook, getBooks, getBookById} from '../controllers/bookController.js';
router.get('/', getBooks); 
router.get('/:id', getBookById); 
router.post('/', createBook); 
router.put('/:id', updateBook); 
router.delete('/:id', deleteBook); 
 
export default router;
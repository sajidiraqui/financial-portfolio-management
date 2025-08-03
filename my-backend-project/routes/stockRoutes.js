import express from 'express';
import { 
  addStockToHolding, 
  deleteStockFromHolding, 
  getUserHoldings, 
  getTransactionHistory 
} from '../controllers/stockController.js';

const router = express.Router();

// Routes for stock management
router.post('/add-stock', addStockToHolding);
router.delete('/delete-stock/:id', deleteStockFromHolding);
router.get('/holdings', getUserHoldings);
router.get('/transaction-history', getTransactionHistory);
router.get('/', (req, res) => {
    res.send('Hello World from /api/stocks!');
  });
  

export default router;

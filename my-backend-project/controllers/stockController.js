import db from '../config/db.js';

// Add stock to the user's holdings (and log the transaction)
export const addStockToHolding = (req, res) => {
  const { stock_id, quantity, purchase_price } = req.body; // Extract data from request body

  if (!stock_id || !quantity || !purchase_price) {
    return res.status(400).json({ error: 'Stock ID, quantity, and purchase price are required.' });
  }

  // Check if the stock exists in the stocks table
  const checkStockSQL = 'SELECT * FROM stocks WHERE id = ?';
  db.query(checkStockSQL, [stock_id], (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Error checking stock.' });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Stock not found.' });
    }

    // Insert the stock into the holdings table for the single user (user_id = 1)
    const insertSQL = 'INSERT INTO holdings (user_id, stock_id, quantity, purchase_price) VALUES (?, ?, ?, ?)';
    db.query(insertSQL, [1, stock_id, quantity, purchase_price], (err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Error adding stock to holdings.' });
      }

      // Log the transaction (buy)
      const insertTransactionSQL = 'INSERT INTO transactions (user_id, stock_id, quantity, price, transaction_type) VALUES (?, ?, ?, ?, ?)';
      db.query(insertTransactionSQL, [1, stock_id, quantity, purchase_price, 'buy'], (err, transactionResults) => {
        if (err) {
          return res.status(500).json({ error: 'Error logging transaction.' });
        }
        res.status(201).json({
          message: 'Stock added to your holdings and transaction logged successfully!',
          stock_id,
          quantity,
          purchase_price
        });
      });
    });
  });
};

// Delete stock from the user's holdings (and log the transaction)
export const deleteStockFromHolding = (req, res) => {
  const { id } = req.params;  // Get the stock holding ID from the URL params

  // Get stock details to determine the price and quantity
  const getStockSQL = 'SELECT * FROM holdings WHERE id = ? AND user_id = 1';
  db.query(getStockSQL, [id], (err, holdingResults) => {
    if (err) {
      return res.status(500).json({ error: 'Error fetching stock details.' });
    }
    if (holdingResults.length === 0) {
      return res.status(404).json({ error: 'Stock not found in holdings.' });
    }

    const stock_id = holdingResults[0].stock_id;
    const quantity = holdingResults[0].quantity;
    const purchase_price = holdingResults[0].purchase_price;

    // Delete the stock from holdings table for user_id = 1
    const deleteSQL = 'DELETE FROM holdings WHERE id = ? AND user_id = 1';
    db.query(deleteSQL, [id], (err, deleteResults) => {
      if (err) {
        return res.status(500).json({ error: 'Error deleting stock from holdings.' });
      }
      if (deleteResults.affectedRows === 0) {
        return res.status(404).json({ error: 'Stock not found in holdings.' });
      }

      // Log the transaction (sell)
      const insertTransactionSQL = 'INSERT INTO transactions (user_id, stock_id, quantity, price, transaction_type) VALUES (?, ?, ?, ?, ?)';
      db.query(insertTransactionSQL, [1, stock_id, quantity, purchase_price, 'sell'], (err, transactionResults) => {
        if (err) {
          return res.status(500).json({ error: 'Error logging transaction.' });
        }
        res.status(200).json({ message: 'Stock deleted from your holdings and transaction logged successfully.' });
      });
    });
  });
};

// Get all holdings for the single user (user_id = 1)
export const getUserHoldings = (req, res) => {
  const sql = 'SELECT holdings.id, stocks.stock_name, stocks.stock_symbol, holdings.quantity, holdings.purchase_price, holdings.purchase_date ' +
              'FROM holdings ' +
              'JOIN stocks ON holdings.stock_id = stocks.id ' +
              'WHERE holdings.user_id = 1';

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Error fetching holdings.' });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: 'No stocks in holdings.' });
    }
    res.status(200).json(results);  // Return the list of stocks in the user's holdings
  });
};

// Get the user's transaction history
export const getTransactionHistory = (req, res) => {
  const sql = 'SELECT transactions.id, stocks.stock_name, stocks.stock_symbol, transactions.quantity, transactions.price, transactions.transaction_type, transactions.transaction_date ' +
              'FROM transactions ' +
              'JOIN stocks ON transactions.stock_id = stocks.id ' +
              'WHERE transactions.user_id = 1';

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Error fetching transaction history.' });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: 'No transactions found.' });
    }
    res.status(200).json(results);  // Return the list of transactions
  });
};

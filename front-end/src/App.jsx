import { useState, useEffect } from 'react';
import API from './api';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
const STORAGE_KEY = 'financial_tracker_transactions';

export default function App() {
 const [transactions, setTransactions] = useState([]);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
  const fetchTransactions = async () => {
    try {
      const response = await API.get('/transactions');
      setTransactions(response.data.data);
      console.log("Transactions fetched successfully!");
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  };

  fetchTransactions();
}, []);
  
const handleFormSubmit = async (data) => {
  try {
    if (editingItem) {
      const response = await API.put(
        `/transactions/${editingItem._id}`,
        data
      );

      setTransactions((prev) =>
        prev.map((item) =>
          item._id === editingItem._id ? response.data.data : item
        )
      );

      setEditingItem(null);
    } else {
      const response = await API.post('/transactions', data);

      setTransactions((prev) => [
        response.data.data,
        ...prev
      ]);
    }
  } catch (error) {
    console.error("Transaction Error:", error);
    alert("Transaction could not be saved!");
  }
};

const handleDelete = async (_id) => {
  const isConfirmed = window.confirm(
    'Are you sure you want to delete this transaction?'
  );

  if (!isConfirmed) return;

  try {
    await API.delete(`/transactions/${_id}`);

    setTransactions((prev) =>
      prev.filter((item) => item._id !== _id)
    );
  } catch (error) {
    console.error("Delete Error:", error);
    alert("Transaction could not be deleted!");
  }
};
  
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const netBalance = totalIncome - totalExpense;

  return (
    <div className="container">
      <header className="header">
        <h1>Financial Tracker</h1>
      </header>

      <section className="dashboard-card">
        <h2>Dashboard</h2>
        <div className="summary-grid">
          <div className="summary-box expense-box">
            <p>Total Expense</p>
            <h3>₹ {totalExpense.toFixed(2)}</h3>
          </div>
          <div className="summary-box income-box">
            <p>Total Income</p>
            <h3>₹ {totalIncome.toFixed(2)}</h3>
          </div>
          <div className="summary-box balance-box">
            <p>Net Balance</p>
            <h3>₹ {netBalance.toFixed(2)}</h3>
          </div>
        </div>
      </section>

      <TransactionForm
        handleFormSubmit={handleFormSubmit}
        editingItem={editingItem}
        setEditingItem={setEditingItem}
      />

      <TransactionList
        transactions={transactions}
        onEdit={(item) => setEditingItem(item)}
        onDelete={handleDelete}
      />
    </div>
  );
}
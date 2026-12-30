import { useState, useEffect } from 'react';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';

const STORAGE_KEY = 'financial_tracker_transactions';

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const handleFormSubmit = (data) => {
    if (editingItem) {
      setTransactions((prev) =>
        prev.map((item) => (item.id === editingItem.id ? { ...data, id: editingItem.id } : item))
      );
      setEditingItem(null);
    } else {
      setTransactions((prev) => [{ ...data, id: Date.now() }, ...prev]);
    }
  };
const handleDelete = (id) => {
    const isConfirmed = window.confirm('Are you sure you want to delete this transaction?');
    if (!isConfirmed) return;

    setTransactions((prev) => prev.filter((item) => item.id !== id));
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
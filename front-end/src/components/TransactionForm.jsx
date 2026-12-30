import { useState, useEffect } from 'react';

const initialState = {
  title: '',
  amount: '',
  type: 'income',
  category: 'Salary',
};

export default function TransactionForm({ handleFormSubmit, editingItem, setEditingItem }) {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingItem) {
      setFormData({
        title: editingItem.title,
        amount: editingItem.amount,
        type: editingItem.type,
        category: editingItem.category,
      });
    } else {
      setFormData(initialState);
    }
  }, [editingItem]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleFormSubmit({
      ...formData,
      amount: Number(formData.amount),
    });
    setFormData(initialState);
  };

  return (
    <form className="trans-form" onSubmit={handleSubmit}>
      <h2>{editingItem ? 'Edit Transaction' : 'Add Your Transaction'}</h2>
      <div className="grid-container">
        <input
          required
          name="title"
          value={formData.title}
          onChange={handleChange}
          type="text"
          placeholder="Title"
        />
        <input
          required
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          type="number"
          placeholder="Amount"
        />
        <select required name="type" value={formData.type} onChange={handleChange}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select required name="category" value={formData.category} onChange={handleChange}>
          <option value="Salary">Salary</option>
          <option value="Freelance">Freelance</option>
          <option value="Utilities">Utilities</option>
          <option value="Food">Food</option>
          <option value="Tech">Tech</option>
          <option value="Rent">Rent</option>
          <option value="Others">Others</option>
        </select>
        <button type="submit">
          {editingItem ? 'Update Transaction' : 'Add Transaction'}
        </button>
        {editingItem && (
          <button type="button" className="cancel-btn" onClick={() => setEditingItem(null)}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
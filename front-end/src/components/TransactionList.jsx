import { useState } from 'react';

export default function TransactionList({ transactions, onEdit, onDelete }) {
  const [filter, setFilter] = useState('all');

  const filtered = transactions.filter((t) => {
    if (filter === 'income') return t.type === 'income';
    if (filter === 'expense') return t.type === 'expense';
    return true;
  });

  return (
    <div className="trans-list">
      <div className="list-header">
        <h2>Transactions</h2>
        <select
          className="filter-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income only</option>
          <option value="expense">Expense only</option>
        </select>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Details</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Category</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-msg">No transactions yet.</td>
              </tr>
            ) : (
              filtered.map((item, i) => (
                <tr key={item._id}>
                  <td>{i + 1}</td>
                  <td>{item.title}</td>
                  <td>
                    <span className={`badge ${item.type}`}>
                      {item.type === 'income' ? 'Income' : 'Expense'}
                    </span>
                  </td>
                  <td className={`amount ${item.type}`}>
                    {item.type === 'income' ? '+ ' : '- '}
                    {Number(item.amount).toFixed(2)}
                  </td>
                  <td>{item.category}</td>
                  <td className="actions">
                    <button className="edit-btn" onClick={() => onEdit(item)}>Edit</button>
                    <button className="delete-btn" onClick={() => onDelete(item._id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
import { TransactionItem } from './TransactionItem';
import '../styles/components/TransactionList.css';

export const TransactionList = ({
  transactions = [],
  onDeleteTransaction,
  onEditTransaction,
}) => {
  return (
    <section className="transaction-list">
      <div className="transaction-list-header">
        <h2>Últimos movimientos</h2>
        <span>
          {transactions.length}{" "} 
          {transactions.length === 1 ? "movimiento" : "movimientos"}
        </span>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <p>No hay movimientos registrados.</p>
        </div>
      ) : (
        <ul>
          {transactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              onDeleteTransaction={onDeleteTransaction}
              onEditTransaction={onEditTransaction}
            />
          ))}
        </ul>
      )}
    </section>
  );
};
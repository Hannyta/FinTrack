import { TransactionItem } from './TransactionItem';

export const TransactionList = ({transactions = [], onDeleteTransaction, onEditTransaction}) => {

  return (
    <div className="transaction-list">
      <h4>Ultimos movimientos</h4>

      {transactions.length === 0 ? (
        <p>No hay movimientos registrados</p>
      ):(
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
    </div>
  )
};
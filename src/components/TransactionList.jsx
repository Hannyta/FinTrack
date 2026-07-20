import { TransactionItem } from './TransactionItem';

export const TransactionList = ({transactions = []}) => {
  return (
    <div className="transaction-list">
        <h4>Ultimos movimientos</h4>
        <ul>
          {transactions.map((transaction) => (
            <TransactionItem 
              key={transaction.id} 
              transaction={transaction} 
            />
          ))}
        </ul>
      </div>
  )
}
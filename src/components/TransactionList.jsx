import { TransactionItem } from './TransactionItem';

export const TransactionList = () => {
  return (
    <div className="transaction-list">
        <h4>Ultimos movimientos</h4>
        <TransactionItem />
    </div>
  )
}
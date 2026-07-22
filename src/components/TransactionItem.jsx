import { formatDate } from '../utils/formatDate';
import { Button } from './Button';

export const TransactionItem = ({ transaction, onDeleteTransaction, onEditTransaction }) => {

  const { id, date, title, amount } = transaction;

  return (
    <li>
      <span>{formatDate(date)}</span> - <strong>{title}</strong>{' '} 
      <span className={amount > 0 ? 'income' : 'expense' }>
        ${amount.toLocaleString('es-ES' )}
      </span>
      <Button text="🗑️" onClick={() => onDeleteTransaction(id)} />
      <Button text="✏️" onClick={() => onEditTransaction(transaction)} />
    </li>
  )
}
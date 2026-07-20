import { formatDate } from '../utils/formatDate';

export const TransactionItem = ({ transaction }) => {

  const { date, title, amount } = transaction;

  return (
    <li>
      <span>{formatDate(date)}</span> - <strong>{title}</strong> <span className={amount > 0 ? 'income' : 'expense' }>
        ${amount.toLocaleString('es-ES' )}
      </span>
    </li>
  )
}
import { formatDate } from '../utils/formatDate';
import { Button } from './Button';
import '../styles/components/TransactionItem.css'

export const TransactionItem = ({ 
  transaction, 
  onDeleteTransaction, 
  onEditTransaction 
}) => {

  const { id, date, title, amount } = transaction;

  return (
    <li className='transaction-item'>
      <div className='transaction-info'>
        <span className='transaction-date'>
          {formatDate(date)}
        </span>
        <h4 className='transaction-title'>
          {title}
        </h4>
      </div>

      <span
        className={`transaction-amount ${
          amount > 0 ? 'income' : 'expense'
        }`}
      >
        ${amount.toLocaleString('es-ES')}
      </span>

      <div className="transaction-actions">
        <Button
          variant="outline"
          text="✏️"
          onClick={() => onEditTransaction(transaction)}
        />

        <Button
          variant="danger"
          text="🗑️"
          onClick={() => onDeleteTransaction(id)}
        />
      </div>
    </li>
  );
};
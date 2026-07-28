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
        <h4 
          className='transaction-title'
          title={title}
        >
          {title}
        </h4>
      </div>

      <span
        className={`transaction-amount ${
          amount > 0 ? 'income' : 'expense'
        }`}
      >
        ${amount.toLocaleString('es-AR')}
      </span>

      <div className="transaction-actions">
        <Button
          variant="outline"
          text="✏️"
          aria-label="Editar movimiento"
          onClick={() => onEditTransaction(transaction)}
        />

        <Button
          variant="danger"
          text="🗑️"
          aria-label="Eliminar movimiento"
          onClick={() => onDeleteTransaction(id)}
        />
      </div>
    </li>
  );
};
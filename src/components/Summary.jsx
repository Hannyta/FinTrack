import { TransactionList } from './TransactionList';
import { Button } from './Button';

export const Summary = ({transactions}) => {

  const total = transactions.reduce((acc, transaction) => acc + transaction.amount, 0);

  const ingresos = transactions.filter(transaction => transaction.amount > 0).reduce((acc, transaction) => acc + transaction.amount, 0);

  const gastos = transactions.filter(transaction => transaction.amount < 0).reduce((acc, transaction) => acc + transaction.amount, 0);

  return (
    <div className="summary">
        <h4>Saldo total</h4>
            <p className="total"> ${total.toLocaleString('es-ES')}</p>

            <div className="summary-details">
              <p className="ingresos">Ingresos: ${ingresos.toLocaleString('es-ES')}</p>
              <p className="gastos">Gastos: ${gastos.toLocaleString('es-ES')}</p>
            </div>

          <Button/>

      <TransactionList/>
    </div>
  )
}
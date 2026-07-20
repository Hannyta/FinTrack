export const Summary = ({transactions = []}) => {

  const total = transactions.reduce((acc, transaction) => acc + transaction.amount, 0);

  const income = transactions.filter(transaction => transaction.amount > 0).reduce((acc, transaction) => acc + transaction.amount, 0);

  const expenses = transactions.filter(transaction => transaction.amount < 0).reduce((acc, transaction) => acc + transaction.amount, 0);

  return (
    <div className="summary">
        <h4>Saldo total</h4>
            <p className="total"> ${total.toLocaleString('es-ES')}</p>

            <div className="summary-details">
              <p className="ingresos">Ingresos: ${income.toLocaleString('es-ES')}</p>
              <p className="gastos">Gastos: ${expenses.toLocaleString('es-ES')}</p>
            </div>

    </div>
  )
}
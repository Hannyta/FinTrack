export const TransactionItem = () => {
  return (
    <div>
      <div className="transaction-item">
        <p className="transaction-date">20/07/2026 8:02</p>
        <p className="transaction-description">🍔 Almuerzo</p>
        <p className="transaction-amount">$-12.000,00</p>
      </div>
      <div className="transaction-item">
        <p className="transaction-date">17/07/2026 18:16</p>
        <p className="transaction-description">🚕 Uber</p>
        <p className="transaction-amount">$-8.000,00</p>
      </div>
      <div className="transaction-item">
        <p className="transaction-date">15/07/2026 8:30</p>
        <p className="transaction-description">💰 Salario</p>
        <p className="transaction-amount">$500.000,00</p>
      </div>
    </div>
  )
}
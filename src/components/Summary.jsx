import '../styles/components/Summary.css';

export const Summary = ({ transactions = [] }) => {
  const total = transactions.reduce(
    (acc, transaction) => acc + transaction.amount,
    0
  );

  const income = transactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);

  const expenses = transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);

  return (
    <section className="summary">
      <h2>Resumen financiero</h2>

      <div className="summary-total">
        <span>Saldo total</span>
        <h1 className={total >= 0 ? "positive" : "negative"}>
          ${total.toLocaleString("es-ES")}
        </h1>
      </div>

      <div className="summary-details">
        <div className="summary-card income-card">
          <span>Ingresos</span>
          <strong>${income.toLocaleString("es-ES")}</strong>
        </div>

        <div className="summary-card expense-card">
          <span>Gastos</span>
          <strong>${Math.abs(expenses).toLocaleString("es-ES")}</strong>
        </div>
      </div>
    </section>
  );
};
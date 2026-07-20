import { Header } from '../components/Header';
import { Summary } from '../components/Summary';
import { TransactionList } from '../components/TransactionList';
import { Button } from '../components/Button';
import { Footer } from '../components/Footer';

export const Home = () => {

  const transactions = [
    { id: 1, description: 'Salario', amount: 500000 },
    { id: 2, description: 'Uber', amount: -8000 },
    { id: 3, description: 'Almuerzo', amount: -12000 },
  ];

  return (
    <>
      <section className="header">
        <Header />
      </section>
      <section className="summary">
        <Summary transactions={transactions}/>
        <Button />
      </section>
      <section className="transaction-list">
        <TransactionList transactions={transactions} />
      </section>
      <section className="footer">
        <Footer />
      </section>
    </>
  )
}
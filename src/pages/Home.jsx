import { Header } from '../components/Header';
import { transactions } from '../data/transactions';
import { Summary } from '../components/Summary';
import { TransactionList } from '../components/TransactionList';
import { Button } from '../components/Button';
import { Footer } from '../components/Footer';
import { useState } from 'react';
import { TransactionForm } from '../components/TransactionForm';

export const Home = () => {

  const [showTransactionForm, setShowTransactionForm] = useState(false);

  return (
    <>
        <Header />

      <main>

        <Summary transactions={transactions}/>

        <Button onClick={() => setShowTransactionForm(prev => !prev)}>
          {showTransactionForm ? 'Cerrar formulario': 'Nueva transacción'}
        </Button>

        {showTransactionForm && <TransactionForm />}

        <TransactionList transactions={transactions} />

      </main>

        <Footer />
    </>
  )
}
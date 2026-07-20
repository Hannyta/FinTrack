import { Header } from '../components/Header';
import { transactions as initialTransactions } from '../data/transactions';
import { Summary } from '../components/Summary';
import { TransactionList } from '../components/TransactionList';
import { Button } from '../components/Button';
import { Footer } from '../components/Footer';
import { useState } from 'react';
import { TransactionForm } from '../components/TransactionForm';

export const Home = () => {

  const [transactions, setTransactions] = useState(initialTransactions);
  const [showTransactionForm, setShowTransactionForm] = useState(false);

  const addTransaction = (newTransaction) => {
    setTransactions(prev => [
      ...prev,
      newTransaction
    ]);

    setShowTransactionForm(false);
  };

  return (
    <>
      <Header />

      <main>

        <Summary transactions={transactions}/>

        <Button onClick={() => setShowTransactionForm(prev => !prev)}>
          {showTransactionForm ? 'Cerrar ✖️': 'Nueva transacción'}
        </Button>

        {showTransactionForm && (
           <TransactionForm 
             onAddTransaction={addTransaction}
           />
        )}

        <TransactionList transactions={transactions} />

      </main>

      <Footer />
    </>
  )
}
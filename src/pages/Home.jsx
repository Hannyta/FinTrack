import { Header } from '../components/Header';
import { transactions as initialTransactions } from '../data/transactions';
import { Summary } from '../components/Summary';
import { TransactionList } from '../components/TransactionList';
import { Button } from '../components/Button';
import { Footer } from '../components/Footer';
import { useState, useEffect } from 'react';
import { TransactionForm } from '../components/TransactionForm';

export const Home = () => {

  const [transactions, setTransactions] = useState([]);
  const [showTransactionForm, setShowTransactionForm] = useState(false);

  useEffect(() => {
    const transactionsFromLocalStorage = localStorage.getItem('transactions');
    if (transactionsFromLocalStorage) {
      setTransactions(JSON.parse(transactionsFromLocalStorage));
    }
  }, []);

  const handleAddTransaction = (newTransaction) => {
    setTransactions(prev => [
      ...prev,
      newTransaction
    ]);

    setShowTransactionForm(false);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(prev => prev.filter(transaction => transaction.id !== id));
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
             onAddTransaction={handleAddTransaction}
           />
        )}

        <TransactionList 
          transactions={transactions} 
          onDeleteTransaction={handleDeleteTransaction}
        />

      </main>

      <Footer />
    </>
  )
}
import { Header } from '../components/Header';
import { transactions as initialTransactions } from '../data/transactions';
import { Summary } from '../components/Summary';
import { TransactionList } from '../components/TransactionList';
import { Button } from '../components/Button';
import { Footer } from '../components/Footer';
import { useState, useEffect } from 'react';
import { TransactionForm } from '../components/TransactionForm';

export const Home = () => {

  const [transactions, setTransactions] = useState(() => {
    try{
      const transactionsFromLocalStorage = localStorage.getItem('transactions');

      return transactionsFromLocalStorage ? JSON.parse(transactionsFromLocalStorage) : initialTransactions; 
    } catch (error) {
      console.error('Error al leer las transacciones desde localStorage:', error);
      return initialTransactions;
    }
  });

  useEffect(() => {
    localStorage.setItem(
      'transactions', 
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const [showTransactionForm, setShowTransactionForm] = useState(false);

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
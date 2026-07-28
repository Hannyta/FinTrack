import { Header } from '../components/Header';
import { transactions as initialTransactions } from '../data/transactions';
import { Summary } from '../components/Summary';
import { TransactionList } from '../components/TransactionList';
import { Button } from '../components/Button';
import { Footer } from '../components/Footer';
import { useState, useEffect } from 'react';
import { TransactionForm } from '../components/TransactionForm';
import '../styles/pages/Home.css'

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

  const [showTransactionForm, setShowTransactionForm] = useState(false);

  const [selectedTransaction, setSelectedTransaction] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      'transactions', 
      JSON.stringify(transactions)
    );
  }, [transactions]);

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

  const handleUpdateTransaction = (updatedTransaction) => {
    setTransactions(prev => prev.map(transaction => 
      transaction.id === updatedTransaction.id ? updatedTransaction : transaction)
    );
    setSelectedTransaction(null);
    setShowTransactionForm(false);
  };

  const handleSelectEdit = (transaction) => {
    setSelectedTransaction(transaction);
    setShowTransactionForm(true);
  }

  const handleToggleForm = () => {
    if (showTransactionForm) {
      setShowTransactionForm(false);
      setSelectedTransaction(null);
    } else {
      setSelectedTransaction(null);
      setShowTransactionForm(true);
    }
  };

  return (
    <>
      <Header />

      <main className="home">

        <section className="summary-card">
          <Summary transactions={transactions}/>
        </section>

        <section className="transaction-form-section">
          {!showTransactionForm && (
            <Button onClick={handleToggleForm}>
                + Nueva transacción
            </Button>
          )}

          {showTransactionForm && (

            <TransactionForm
              onAddTransaction={handleAddTransaction}
              onUpdateTransaction={handleUpdateTransaction}
              selectedTransaction={selectedTransaction}
              onClose={() => {
                setShowTransactionForm(false);
                setSelectedTransaction(null);
              }}
            />
          )}
        </section>

        <section className="transaction-list-card">
          <TransactionList 
            transactions={transactions} 
            onDeleteTransaction={handleDeleteTransaction}
            onEditTransaction={handleSelectEdit}
          />
        </section>

      </main>

      <Footer />
    </>
  )
}
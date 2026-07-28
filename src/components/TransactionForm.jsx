import { useState, useEffect } from "react";
import { Button } from "./Button";
import '../styles/components/TransactionForm.css'

export const TransactionForm = ({
    onAddTransaction,
    onUpdateTransaction,
    selectedTransaction, 
    onClose
}) => {

    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        type: 'expense',
        date: ''
    });

    useEffect(() => {
        if (selectedTransaction) {
            setFormData({
                title: selectedTransaction.title,
                amount: Math.abs(selectedTransaction.amount),
                type: selectedTransaction.amount > 0 ? 'income' : 'expense',
                date: selectedTransaction.date.slice(0, 10)
            });
        } else {
            setFormData({
                title: '',
                amount: '',
                type: 'expense',
                date: ''
            });
        }
    }, [selectedTransaction]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
            onClose?.();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!formData.title || !formData.amount || !formData.date) {
            alert('Por favor, complete todos los campos.');
            return;
        }

        const amount = Number(formData.amount);

        const finalAmount = 
            formData.type === 'expense' 
            ? -Math.abs(amount) 
            : Math.abs(amount);
    
        const now = new Date();
        const horas = String(now.getHours()).padStart(2, '0');
        const minutos = String(now.getMinutes()).padStart(2, '0');
        const segundos = String(now.getSeconds()).padStart(2, '0');
        const fechaActual = new Date(`${formData.date}T${horas}:${minutos}:${segundos}`);

        if (selectedTransaction) {
            const updatedTransaction = {
                ...selectedTransaction,
                title: formData.title,
                amount: finalAmount,
                date: fechaActual.toISOString()
            };

            if (onUpdateTransaction) {
                onUpdateTransaction(updatedTransaction);
            }

        } else {
            const newTransaction = {
                id: Date.now(),
                title: formData.title,
                amount: finalAmount,
                date: fechaActual.toISOString()
            };

            if (onAddTransaction) {
              onAddTransaction(newTransaction);
            }
        }

        setFormData({
            title: '',
            amount: '',
            type: 'expense',
            date: ''
        });
    };

    return (
    <form className="transaction-form" onSubmit={handleSubmit}>
        <div className="form-header">
            <h3>
                {selectedTransaction
                    ? "Editar movimiento"
                    : "Nueva Transacción"
                }
            </h3>

            <button
                type="button"
                className="close-btn"
                onClick={onClose}
                aria-label="Cerrar formulario"
            >
                X
            </button>
        </div>

        <div className="form-group">
            <label htmlFor="title">Título</label>
            <input
                id="title"
                type="text" 
                name="title" 
                placeholder="Ej. pago de taxi" 
                value={formData.title} 
                onChange={handleChange} 
            />
        </div>

        <div className="form-row">

            <div className="form-group">
                <label htmlFor="amount">Monto</label>
                <input
                    id="amount"
                    type="number" 
                    name="amount"
                    min="0"
                    step="0.01"
                    placeholder="0.00" 
                    value={formData.amount} 
                    onChange={handleChange} 
                />
            </div>
            
            <div className="form-group">
                <label htmlFor="type">Tipo</label>
                <select 
                    id="type"
                    name="type" 
                    value={formData.type} 
                    onChange={handleChange}
                >
                    <option value="income">Ingreso (+)</option>
                    <option value="expense">Gasto (-)</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="date">Fecha</label>
                <input 
                    id="date"
                    type="date"
                    name="date"
                    value={formData.date} 
                    onChange={handleChange}
                />
            </div>
        </div>
       
       <Button 
            type="submit" 
            text={selectedTransaction ? "Actualizar" : "Guardar"}
        />
    </form>
    );
};
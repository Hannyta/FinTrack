import { useState } from "react";
import { Button } from "./Button";

export const TransactionForm = ({onAddTransaction}) => {

    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        type: 'expense',
        date: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!formData.title || !formData.amount || !formData.date) {
            alert('Por favor, complete todos los campos.');
            return;
        }

        const finalAmount = formData.type === 'expense' ? -Math.abs(formData.amount) : Math.abs(formData.amount);
    
        const now = new Date();
        const horas = String(now.getHours()).padStart(2, '0');
        const minutos = String(now.getMinutes()).padStart(2, '0');
        const segundos = String(now.getSeconds()).padStart(2, '0');
        const fechaActual = new Date(`${formData.date}T${horas}:${minutos}:${segundos}`);

        const newTransaction = {
            id: Date.now(),
            title: formData.title,
            amount: finalAmount,
            date: fechaActual.toISOString()
        };

        console.log('Nueva transacción:', newTransaction);

        if (onAddTransaction) {
            onAddTransaction(newTransaction);
        }

        setFormData({
            title: '',
            amount: '',
            type: 'expense',
            date: ''
        });
    };

    return (
    <form onSubmit={handleSubmit}>
        <input 
           type="text" 
           name="title" 
           placeholder="Título" 
           value={formData.title} 
           onChange={handleChange} 
        />
        
        <input 
           type="number" 
           name="amount" 
           placeholder="Monto" 
           value={formData.amount} 
           onChange={handleChange} 
        />
        
        <select 
           name="type" 
           value={formData.type} 
           onChange={handleChange}
        >
            <option value="income">Ingreso (+)</option>
            <option value="expense">Gasto (-)</option>
        </select>
        
        <input 
            type="date" 
            name="date" 
            placeholder="Fecha" 
            value={formData.date} 
            onChange={handleChange} 
        />
       
       <Button type="submit" text="Registrar" />
    </form>
    );
}
import { Button } from "./Button";

export const TransactionForm = () => {

    return (
    <form>
        <input type="text" placeholder="Título" />
        <input type="number" placeholder="Monto" />
        <input type="date" />
       <Button text="Registrar" />
    </form>)
}
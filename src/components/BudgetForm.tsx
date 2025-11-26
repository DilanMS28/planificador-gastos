import { useState, type ChangeEvent, useMemo } from "react";
import { useBudget } from "../hooks/useBudget";

export default function BudgetForm() {

    const [budget, setBudget] = useState(0);
    const {dispatch} = useBudget();

    const handleChange = (e: ChangeEvent<HTMLInputElement>)=>{
        setBudget(e.target.valueAsNumber);
    }

    const isValid = useMemo(()=> {
        return isNaN(budget) || budget <= 0;
    }, [budget])

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        dispatch({type: "add-budget", payload:{budget}})
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex flex-col space-y-5">
                <label htmlFor="budget" className="text-4xl text-blue-600 font-bold text-center">Definir Presupuesto</label>

                <input
                    id="budget"
                    type="number"
                    placeholder="Define tu presupuesto"
                    name="budget"
                    value={budget}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 p-2"
                />

            </div>

            <input
                type="submit"
                value="Definir Presupuesto"
                disabled={isValid}
                className="bg-blue-600 hover:bg-blue-700 cursor-pointer w-full p-2 text-white font-black uppercase disabled:opacity-40"
            />

        </form>
    )
}

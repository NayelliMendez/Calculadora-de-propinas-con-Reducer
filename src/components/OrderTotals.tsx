import { useMemo } from "react"
import { OrderItem } from "../types"
import { formatCurrency } from "../helpers"
import { Dispatch } from "react"
import { OrderAction } from "../reducers/order-Reducer"

type OrderTotalsProps = {
    order : OrderItem[],
    tip: number
    dispatch: Dispatch< OrderAction>
}

export const OrderTotals = ({order, tip, dispatch}: OrderTotalsProps) => {

    //se usa un useMemo porque hace el proseso mas rapido
    const subTotal = useMemo(() => order.reduce((total, item) => total + (item.quantity * item.price), 0), [order])
    const tipAmount = useMemo(() => subTotal * tip , [tip, order])
    const total = useMemo(() => subTotal + tipAmount, [tip, order])
  return (
    <>
   <div className="space-y-3">
    <h2 className="font-black text-2xl">Totales y Propina:</h2>
    <p>Subtotal a pagar: {''}
        <span className="font-bold">{formatCurrency(subTotal)}</span>
    </p>
    <p>Propina: {''}
        <span className="font-bold">{formatCurrency(tipAmount)}</span>
    </p>
    <p>Total a pagar: {''}
        <span className="font-bold">{formatCurrency(total)}</span>
    </p>
   </div>
   <button className="w-full bg-black p-3 uppercase text text-white font-bold mt-10 disabled:opacity-5 "
   disabled={subTotal === 0}
   onClick={() => dispatch({type :'enviar-Item'})}>
    Enviar Orden
   </button>

    </>

  )
}

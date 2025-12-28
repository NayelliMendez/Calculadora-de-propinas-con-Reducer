import { formatCurrency } from "../helpers"
import { OrderAction } from "../reducers/order-Reducer"
import {  OrderItem } from "../types"
import { Dispatch } from "react"

type OrderContentsProps = {
    order: OrderItem[],
    dispatch: Dispatch< OrderAction>
}

export const OrderContents = ({ order, dispatch }: OrderContentsProps) => {
    return (
        <div>
            <h2 className="font-black text-4xl">Consumo</h2>
            <div className="space-y-3 mt-5 ">
                {
                        order.map(item => (
                            <div key={item.id}
                                className="flex justify-between border-t border-gray-200 py-5 last-of-type:border-b">

                                <div>
                                <p className="text-lg">
                                    {item.name}-{formatCurrency(item.price)}
                                </p>
                                <p className="font-black">
                                    Cantidad:{item.quantity}-{formatCurrency(item.price * item.quantity)}

                                </p>
                                </div>

                                <button className="bg-red-600 h-8 w-8 rounded-full text-white font-black"
                                onClick={() => dispatch({type:'delete-Item', payload: {id: item.id}})}>
                                    x
                                </button>
                            </div>
                        ))
                    
                }
            </div>
        </div>
    )
}

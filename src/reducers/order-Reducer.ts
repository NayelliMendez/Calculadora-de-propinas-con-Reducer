import { MenuItems, OrderItem } from "../types";

export type OrderAction =
    { type: 'add-Item', payload: { item: MenuItems } } |
    { type: 'delete-Item', payload: { id: MenuItems['id'] } } |
    { type: 'enviar-Item' } |
    { type: 'set-Tip', payload: { value: number } }


export type OrderState = {
    order: OrderItem[],
    tip: number
}

const valueInitial = () :OrderItem[]  => {
   const localStorageOrder = localStorage.getItem('order')
       return  localStorageOrder ? JSON.parse(localStorageOrder) : []

}


export const initialState: OrderState = {
    order: valueInitial(),
    tip: 0
}

export const OrderReducer = (
    state: OrderState = initialState,
    action: OrderAction
) => {
    if (action.type === 'add-Item') {
        let newOrden: OrderItem[]
        const itemExist = state.order.find(orderItem => orderItem.id === action.payload.item.id)
        if (itemExist) {
            newOrden = state.order.map(orderItem => orderItem.id === action.payload.item.id ? { ...orderItem, quantity: orderItem.quantity + 1 } : orderItem)


        } else {
            const newItem = { ...action.payload.item, quantity: 1 }
            newOrden = [...state.order, newItem]
        }

        return {
            ...state,
            order: newOrden
        }
    }
    if (action.type === 'delete-Item') {
        const NewOrder = state.order.filter(item => item.id !== action.payload.id)

        return {
            ...state,
            order: NewOrder
        }
    }
    if (action.type === 'enviar-Item') {

        return {
            ...state,
            order: [],
            tip: 0
        }
    }
    if (action.type === 'set-Tip') {
        const tip = action.payload.value
        return {
            ...state,
            tip
        }
    }
    return state
}


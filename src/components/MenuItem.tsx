import { OrderAction } from "../reducers/order-Reducer"
import type { MenuItems } from "../types"
import { Dispatch } from "react"


type MenuItemProps = {
    item:MenuItems
    dispatch: Dispatch< OrderAction>
}
export default function MenuItem({item, dispatch}: MenuItemProps) {
  return (
<button className="border-2 border-teal-400 hover:bg-teal-100 w-full p-3 justify-between "
onClick={() => dispatch({type:'add-Item', payload:{item}})} >
<h1>Producto: {item.name}</h1>
<h2 className="font-black">price: ${item.price}</h2>

</button>

  )
}

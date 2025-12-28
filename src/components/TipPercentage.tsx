
import {Dispatch} from 'react'
import { OrderAction } from '../reducers/order-Reducer'

const tipOptions = [
    {
      id: 'tip-10',
      value: .10,
      label: '10%'
    },
    {
      id: 'tip-20',
      value: .20,
      label: '20%'
    },
    {
      id: 'tip-50',
      value: .50,
      label: '50%'
    },
  ]

  type TipPercentageFormProps = {
   dispatch: Dispatch< OrderAction>
   Tip: number
  
  }
  
  export function TipPercentage ({dispatch, Tip}: TipPercentageFormProps) {

    return (
      <div>
        <h2 className="font-black text-2xl my-2"> Propina:</h2>
        <form>
            {
                tipOptions.map(tip => (
                    <div key={tip.id}>
                        <label htmlFor={tip.id}> {tip.label}</label>
                        {/** el input es para hacercirculitos y los seleccione */}
                        <input 
                        id={tip.id}
                        type="radio"
                        name="tip"
                        value={tip.value}
                        //el + es para convertir el string en numero ya que settip es de tipo numero y lo que esto regresa es un sting
                        onChange={e => dispatch({type :'set-Tip', payload: {value: +e.target.value}})}
                        checked={tip.value === Tip}
                        />

                    </div>
                ))
            }

        </form>
        
      </div>
    )
  }
  
 
  
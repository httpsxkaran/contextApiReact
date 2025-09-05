import React, { useContext } from 'react'
import { Counter } from '../context/Context'

export default function Cart3() {
    const {val, setVAl} = useContext(Counter);

  return (
    <div>{val}</div>
  )
}

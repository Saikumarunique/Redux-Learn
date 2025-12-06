// import React from 'react'
import { useDispatch } from 'react-redux';
import { AddMoney } from './store';

export default function Button() {
    const dispatch = useDispatch();
  return (
    <div>
      <button onClick={()=>dispatch(AddMoney(500))}>Add Money</button>
    </div>
  )
}

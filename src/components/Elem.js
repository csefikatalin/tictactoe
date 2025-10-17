import React from 'react'

export default function Elem(props) {

    function katt(){
      
        /* a kattApp függvényet kellene meghívni */
        props.katt(props.index)
    }

  return (
    <div className="elem" onClick={katt}>{props.adat}</div>
  )
}

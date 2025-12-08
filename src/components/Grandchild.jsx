import React from 'react'
import Grandparent from './Grandparent'

export default function Grandchild({propsgrand}) {
  return (
    <div>Grandchild {propsgrand}
    <Grandparent propsgrandparent={propsgrand}/>
    </div>
  )
}

import {userstate} from 'react'
import React from "react";
import './child.css'

function Child(props){
return(
    <div>
<img src= {props.imgSrc} className='images'/>
 <h2> {props.brand} </h2>
 <h3>{props.about}</h3>
    
    </div>
)

}

export default Child;


import { useState } from "react";


const InputHandle = (props) => {
    return (
        <>
            <input type="text" placeholder="Enter Any Input" 
            onChange={props.handleInput}
            />
        </>
    )

}

export default InputHandle;
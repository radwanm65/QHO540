//import { useState } from 'react';

interface InputComponentProps {
    title: string;
    onNameEntered: (name: string) => void;
}

 function InputComponent({title, onNameEntered} : InputComponentProps) {


    return (
        <div>
        <h1>{title}</h1>
        <fieldset>
        <input type='text' id='name' onChange={(e) => {
            onNameEntered(e.target.value);
        }} />
        </fieldset>
        </div>
    )
}
export default InputComponent;
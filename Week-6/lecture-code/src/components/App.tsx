import { useState } from 'react';
import InputComponent from './InputComponent';
import GreetingComponent from './GreetingComponent';

interface AppProps {
    title: string;
    defaultName: string;
}

export default function App({title, defaultName}: AppProps) {
    const [name, setName] = useState(defaultName);


    function updateStateName(name: string) {
        setName(name);
    }

    return (
        <div>
        <InputComponent title={title} onNameEntered={updateStateName} />
        <GreetingComponent name={name} />
        </div>
    )

}
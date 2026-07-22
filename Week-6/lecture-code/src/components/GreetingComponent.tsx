
interface GreetingProps {
    name: string;
}

export default function GreetingComponent({name}: GreetingProps) {
    return (
        <div>{name}</div>
    )
}
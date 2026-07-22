import { useState} from "react";
import type { ChangeEvent } from "react";

interface AddProductProps {
    onAddProduct: (name: string) => void;
}

export default function AddProduct({ onAddProduct }: AddProductProps) {

    const [name, setName] = useState("");

    function handleClick(): void {

        if (name.trim() === "")
            return;

        onAddProduct(name);

        setName("");
    }

    function handleChange(event: ChangeEvent<HTMLInputElement>): void {
        setName(event.target.value);
    }

    return (

        <fieldset>

            <legend>Add Product</legend>

            <input
                type="text"
                value={name}
                onChange={handleChange}
            />

            <button onClick={handleClick}>
                Add
            </button>

        </fieldset>

    );
}
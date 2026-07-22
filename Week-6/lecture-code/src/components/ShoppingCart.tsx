import { useState} from "react";
import type { ChangeEvent } from "react";


interface ShoppingCartProps {
    store: string;
}

interface Item {
    id: number;
    name: string;
}

export default function ShoppingCart({ store }: ShoppingCartProps) {
    const [cart, setCart] = useState<Item[]>([]);
    const [itemName, setItemName] = useState<string>("");

    const cartHtml = cart.map((item: Item) => (
        <li key={item.id}>{item.name} with an ID {item.id} <button>Remove</button></li>
    ));

    function addItem(): void {
        if (itemName.trim() === "") return;

        const newItem: Item = {
            id: cart.length + 1,
            name: itemName.trim(),
        };

        setCart([...cart, newItem]);
        setItemName("");
    }

    function handleChange(event: ChangeEvent<HTMLInputElement>): void {
        setItemName(event.target.value);
    }

    return (
        <div>
            <h1>{store} Shopping Cart</h1>

            <div>
                <h2>Add something to your shopping cart</h2>

                <fieldset>
                    <input
                        type="text"
                        value={itemName}
                        onChange={handleChange}
                    />

                    <input
                        type="button"
                        value="Go!"
                        onClick={addItem}
                    />
                </fieldset>
            </div>

            <p>Here is your shopping cart:</p>

            <ul>{cartHtml}</ul>
        </div>
    );
}
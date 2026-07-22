import { useState } from "react";
import AddProduct from "./AddProduct";
import ProductList from "./ProductList";

export interface Product {
    id: number;
    name: string;
}

interface ShoppingCartProps {
    store: string;
}

export default function ShoppingCart({ store }: ShoppingCartProps) {

    // Shared state
    const [products, setProducts] = useState<Product[]>([]);

    function addProduct(name: string): void {

        const newProduct: Product = {
            id: products.length + 1,
            name: name
        };

        setProducts([...products, newProduct]);
    }

    return (
        <div>

            <h1>{store} Shopping Cart (Using Lifting State Up)</h1>

            <AddProduct onAddProduct={addProduct} />

            <ProductList products={products} />

        </div>
    );
}


import type { Product } from "./ShoppingCart2";

interface ProductListProps {
    products: Product[];
}

export default function ProductList({ products }: ProductListProps) {

    return (

        <div>

            <h2>Products</h2>

            <ul>

                {products.map(product => (

                    <li key={product.id}>
                        {product.name}
                    </li>

                ))}

            </ul>

        </div>

    );

}
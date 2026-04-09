import { useState } from "react";
import { Button } from "react-bootstrap";
import "./products.css";

import { allProducts } from "../data/product";
import ProductCard from "../productCard/ProductCard";

const Products = () => {
    const [card, setCard] = useState([]);
    // añadir un estado para los mensajes

    // Agregar producto al carrito
    const addToCard = (product) => {
        // Validar que no se agregue 2 veces el mismo producto
        const exist = card.find((el) => el.code === product.code);

        if (exist) {
            alert("El producto ya existe en el carrito");
            return;
        }

        setCard([...card, product]);
        alert("Su producto fue añadido correctamente.");
    };

    // Eliminar producto
    const removeProduct = (code) => {
        const newCart = card.filter((item) => item.code !== code); // El nuevo arrar tiene todos los productos que ya tenia menos el que eliminamos

        setCard(newCart);
        alert("Su artículo se eliminó con éxito!");
    };

    const total = card.reduce((acc, item) => acc + item.price, 0);

    const buy = () => {
        alert("Su compra fue satisfactoria. Saludos!");
        setCard([]);
    };

    return (
        <div>
            <section>
                <h3 className="fw-bold">Lista de Productos</h3>

                {allProducts.map((prod) => (
                    <ProductCard
                        key={prod.code}
                        product={prod}
                        onAdd={addToCard}
                    />
                ))}
            </section>

            <section>
                <h3 className="fw-bold mt-4">Carrito</h3>
                {
                    <ul>
                        {card.map((item) => (
                            <li
                                className="d-flex align-items-center justify-content-center gap-2 m-1"
                                key={item.code}
                            >
                                {item.name} - ${item.price}
                                <Button
                                    variant="warning"
                                    size="sm"
                                    onClick={() => removeProduct(item.code)}
                                >
                                    Eliminar
                                </Button>
                            </li>
                        ))}
                    </ul>
                }

                {card.length === 0 ? (
                    "Su carrito aún esta vacio"
                ) : (
                    <h4>Total: ${total}</h4>
                )}

                {card.length > 0 && (
                    <div className="mt-3">
                        <Button variant="success" onClick={buy}>
                            Comprar
                        </Button>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Products;

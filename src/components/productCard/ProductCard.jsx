import { Button } from "react-bootstrap";
import './productCard.css'

const ProductCard = ({ product, onAdd }) => {

    return (
        <div className="mt-2">
            <h2>{product.name}</h2>
            <p>Precio: ${product.price}</p>
            <p>Disponible: {product.isAvailable ? "Si" : "No"}</p>

            <Button 
                variant="dark"
                size="sm"
                onClick={() => onAdd(product)}
                disabled={!product.isAvailable}
            >
                Agregar al Carrito
            </Button>
        </div>
    );
};

export default ProductCard;

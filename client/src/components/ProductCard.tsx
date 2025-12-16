import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cart.slice';
import type { Product } from '../store/products.slice';




export default function ProductCard({ product }: { product: Product }) {
    const dispatch = useDispatch();
    return (
        <div className="border rounded-xl p-4 shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white flex flex-col items-center text-center">
            {product.imageUrl && (
                <img
                    src={`http://localhost:4000${product.imageUrl}`}
                    className="w-full h-40 object-cover mb-3 rounded-lg hover:scale-105 transition-transform duration-300"
                />
            )}
            <div className="font-semibold text-lg text-gray-800 mb-1">{product.name}</div>
            <div className="text-gray-600 mb-3">฿{Number(product.price).toFixed(2)}</div>
            <button
                className="mt-auto bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md"
                onClick={() => dispatch(addToCart(product))}
            >
                ใส่ตะกร้า
            </button>
        </div>
    );
}








// export default function ProductCard({ product }: { product: Product }) {
//     const dispatch = useDispatch();
//     return (
//         <div className="border rounded-xl p-4 shadow-sm">
//             {product.imageUrl && <img
//                 src={`http://localhost:4000${product.imageUrl}`}
//                 className="w-full h-40 object-cover mb-2"
//             />
//             }
//             <div className="font-semibold">{product.name}</div>
//             <div>฿{Number(product.price).toFixed(2)}</div>
//             <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded" onClick={() => dispatch(addToCart(product))}>ใส่ตะกร้า</button>
//         </div>
//     );
// }


// <img src={`${import.meta.env.VITE_API_URL?.replace('/api', '')}${product.imageUrl}`} className="w-full h-40 object-cover mb-2" />
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom'
import { addToCartItems } from '../redux/cartSlice';

function ProductDetail() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [product, setProduct] = useState(false);


    useEffect(() => {
        getProductById(id);
    }, [id])
    const getProductById = async (id) => {
        try {
            setLoading(true)
            const res = await fetch(`/api/products/${id}`);
            const data = await res.json();
            setProduct(data)
            console.log(res);
        } catch (error) {
            console.error(error);
            setLoading(false)

        }
        finally {
            setLoading(false);
        }
    }

    const addToCart = (product) =>{
       const res =  dispatch(
            addToCartItems(product)
        );
        console.log(res);
    }


    if (loading) return <div style={{ textAlign: 'center', margin: '100px', color: '#f97316', }}>
        Loadding Product
    </div>




    return (
        <div className='product-detail-container'>

            <div className='product-detail'>
                <div className='detail-image-container'>
                    <img src={product.imageUrl} alt={product.name} className='detail-image' />
                </div>
                <div className='detail-info'>
                    <h2>{product.name}</h2>
                    <p>{product?.price?.toFixed(2)}</p>
                    <div style={{ marginBottom: '25px' }}>
                        <h4 style={{color : '#fff', marginBottom:'10px'}}>Product Description</h4>
                        <p style={{color : '#a1a1aa' , lineHeight:'1.8'}}>{product.description}</p>
                    </div>
                    <div onClick={() => addToCart(product)} className='btn' style={{width:'100%'}}>
                        Add To Cart
                    </div>
                    <p style={{color : 'green' , lineHeight:'1.8'}}>Available stock : {product.stock}</p>




                </div>




            </div>

        </div>
    )
}

export default ProductDetail
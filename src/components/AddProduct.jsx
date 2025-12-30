import { useForm } from 'react-hook-form'
import './style.css'
import { useAuth } from '../auth/AuthContext'
import axiosInstance from '../utils/axiosInstance'
import { useLocation } from 'react-router-dom'

export default function AddProduct(){
    
    const {register,handleSubmit} = useForm()
    const {user} = useAuth()
    const location = useLocation()
    const editProduct = location.state

    const onAddProduct = async (data) => {
        try {
            let res

            if (editProduct) {
                res = await axiosInstance.put(
                    `/product/update-product/${editProduct._id}`,
                    {
                        name: data.name,
                        price: data.price,
                        category: data.category
                    }
                )
            } else {
                res = await axiosInstance.post('/product/add-product', {
                    name: data.name,
                    price: data.price,
                    category: data.category
                })
            }

            alert(res.data.message)
        } catch (err) {
            console.error(err.response?.data || err.message)
            alert(err.response?.data?.message || "Operation failed")
        }
    }


    return(
        <>
            <div className="add-product-container">
                <h2>{editProduct ? "Update Product" : "Add Product"}</h2>
                <form autoComplete='off' onSubmit={handleSubmit(onAddProduct)}>
                    <div className="input-field">
                        <label>Product Name</label>
                        <input type='text' 
                        defaultValue={editProduct ? editProduct.name : ""}
                        {...register('name')} 
                        required/>
                    </div>
                    <div className="input-field">
                        <label>Product Price</label>
                        <input type='number' 
                        defaultValue={editProduct ? editProduct.price : ""}
                        {...register('price')} 
                        required/>
                    </div>
                    <div className="input-field">
                        <label>Product Category</label>
                        <input type='text' 
                        defaultValue={editProduct ? editProduct.category : ""}
                        {...register('category')} 
                        required/>
                    </div>
                    <button type='submit'>{editProduct ? "Update Product" : "Add Product"}</button>
                </form>
            </div>
        </>
    )
}
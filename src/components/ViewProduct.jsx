import { useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import './style.css'
import axiosInstance from '../utils/axiosInstance'
import { useNavigate } from 'react-router-dom'

export default function ViewProduct(){

    const {user} = useAuth()

    const [product,setProducts] = useState([])

    const navigate = useNavigate()

    const getUserProducts=async()=>{
        const res = await axiosInstance.get('/product/get-products')
        const resData = res.data
        if(resData.status){
            setProducts(resData.message)
        }
    }

    useEffect(()=>{
        getUserProducts()
    },[])

    const deleteUserProducts=async(id)=>{
        try{
            const res = await axiosInstance.delete(`/product/delete-product/${id}`)
            alert(res.data.message)
            if(res.data.status){
                getUserProducts()
            }
        }
        catch(err){
            console.log(err);
            alert('Product is not deleting')
        }
    }
    return(
        <>
            <div className="view-product-container">
                <h2>View Products</h2>
                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Category</th>
                            <th>Update</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            product.length === 0 ?
                            <tr>
                                <td colSpan="6">No Products Available</td>
                            </tr>
                            :
                            product.map((p,index)=>{
                                return(
                                    <tr key={p._id}>
                                        <td>{index+1}</td>
                                        <td>{p.name}</td>
                                        <td>{p.price}</td>
                                        <td>{p.category}</td>
                                        <td><button onClick={()=>navigate('/dashboard/add-product',{state:p})}>EDIT</button></td>
                                        <td><button onClick={()=>deleteUserProducts(p._id)}>DELETE</button></td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
        </>
    )
}
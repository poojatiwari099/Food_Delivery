import React, { useState } from 'react'
import './Add.css'
import { assets } from '../../assets/assets'
import axios from 'axios';
import { toast } from 'react-toastify';
import { Upload, Plus, ShoppingBag } from 'lucide-react';

const Add = ({url}) => {

  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "Salad"
  })

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        toast.error("Please sign in as admin before adding a product.");
        return;
      }

      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("price", Number(data.price));
      formData.append("category", data.category);
      formData.append("image", image);

      const response = await axios.post(`${url}/api/food/add`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        setData({
          name: "",
          description: "",
          price: "",
          category: "Salad"
        });
        setImage(false);
        toast.success(response.data.message);
      } else {
        toast.error(response.data.message || "Unable to add product.");
      }
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error("Unauthorized. Please login again.");
      } else {
        toast.error(error.response?.data?.message || "Failed to add product.");
      }
      console.error("Add product error:", error);
    }
  }

  return (
    <div className='add-page'>
      <div className="add-header">
        <div className="add-header-left">
          {/* <p className="add-breadcrumb">Admin / Add Item</p> */}
          <h1>Add New Product</h1>
          <p className="add-subtext">Create a new culinary masterpiece for your menu</p>
        </div>
      </div>

      <div className='add-content-card'>
        <form className='add-form' onSubmit={onSubmitHandler}>
          <div className="form-section image-upload-section">
            <h3 className="section-title">Product Image</h3>
            <div className='add-img-upload'>
              <label htmlFor='image' className="upload-label">
                <div className={`upload-preview ${!image ? 'empty' : ''}`}>
                  {image ? (
                    <img src={URL.createObjectURL(image)} alt="Preview" />
                  ) : (
                    <div className="upload-placeholder">
                      <Upload size={32} />
                      <span>Click to upload image</span>
                    </div>
                  )}
                </div>
              </label>
              <input onChange={(e) => setImage(e.target.files[0])} type='file' id='image' hidden required />
            </div>
          </div>

          <div className="form-section details-section">
            <h3 className="section-title">Basic Information</h3>
            
            <div className='form-group'>
              <label>Product Name</label>
              <div className="input-wrapper">
                <ShoppingBag size={18} className="input-icon" />
                <input 
                  onChange={onChangeHandler} 
                  value={data.name} 
                  type='text' 
                  name='name' 
                  placeholder='Enter product name (e.g. Spicy Grilled Salad)' 
                  required
                />
              </div>
            </div>

            <div className='form-group'>
              <label>Description</label>
              <textarea 
                onChange={onChangeHandler} 
                value={data.description} 
                name='description' 
                rows='5' 
                placeholder='Describe the flavors, ingredients, and uniqueness...' 
                required 
              />
            </div>

            <div className='form-row'>
              <div className='form-group half'>
                <label>Category</label>
                <select name='category' onChange={onChangeHandler} value={data.category}>
                  <option value="Salad">Salad</option>
                  <option value="Fry rice">Fry Rice</option>
                  <option value="Desert">Desert</option>
                  <option value="Burger">Burger</option>
                  <option value="Pizza">Pizza</option>
                  <option value="Sandwich">Sandwich</option>
                  <option value="Noodles">Noodles</option>
                  <option value="Drinks">Drinks</option>
                  <option value="momo">Momo</option>


                </select>
              </div>
              
              <div className='form-group half'>
                <label>Price (₹)</label>
                <div className="input-wrapper">
                  <span className="currency-prefix">₹</span>
                  <input 
                    onChange={onChangeHandler} 
                    value={data.price} 
                    type='number' 
                    name='price' 
                    placeholder='0.00' 
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button type='submit' className='add-submit-btn'>
                <Plus size={18} />
                <span>Add Product</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Add
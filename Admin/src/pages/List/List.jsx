import React, { useEffect, useState } from 'react'
import './List.css'
import axios from 'axios';
import { toast } from 'react-toastify';
import { Trash2, ShoppingBag, Package, List as ListIcon } from 'lucide-react';

const List = ({ url, searchTerm = "" }) => {


  const [list, setList] = useState([]);

  const fetchList = async () => {
    const response = await axios.get(`${url}/api/food/list`);

    if(response.data.success){
      setList(response.data.data)
    }
    else{
      toast.error('error')
    }
  }

 const removeFoode = async(foodId) =>{
  const response = await axios.post(`${url}/api/food/remove`,{id:foodId})

  await fetchList();
  if(response.data.success){
    toast.success(response.data.message)
  }
  else{
    toast.error("Error")
  }

 }

  useEffect(()=>{
    fetchList();
},[]);

  return (
    <div className='list-page'>
      <div className="list-header">
        <div className="list-header-left">
          {/* <p className="list-breadcrumb">Admin / All Items</p> */}
          <h1>Food Inventory</h1>
          <p className="list-subtext">Manage and monitor all food items in your menu</p>
        </div>
      </div>

      <div className='list-content-card'>
        <div className='list-table-container'>
          <table className='list-table'>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th className='text-center'>Action</th>
              </tr>
            </thead>
            <tbody>
              {list.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase())).length > 0 ? (
                list.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase())).map((item, index) => (
                  <tr key={index} className='list-table-row'>
                    <td className='img-cell'>
                      <div className='list-img-wrap'>
                        <img src={`${url}/images/` + item.image} alt={item.name} />
                      </div>
                    </td>
                    <td className='name-cell'>
                      <p className='item-name'>{item.name}</p>
                    </td>
                    <td className='category-cell'>
                      <span className='item-category-badge'>{item.category}</span>
                    </td>
                    <td className='price-cell'>
                      <p className='item-price'>₹{item.price}</p>
                    </td>
                    <td className='action-cell'>
                      <button 
                        onClick={() => removeFoode(item._id)} 
                        className='delete-btn'
                        title="Remove Item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-data-cell">
                    <div className='no-data-content'>
                      <Package size={48} />
                      <p>No items found in your inventory</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default List
import React, { useContext} from 'react'
import "./Fooditem.css"
import { assests } from '../../assets/assets'
import { StoreContext } from '../../context/storeContext';

const Fooditem = ({id,name,price,description,image}) => {


    const {cartItems,addToCart,removeFromCart } = useContext(StoreContext)

  return (
    <div className="food-item">
        <div className="food-item-img-container">
            <img className='food-item-image' src={image} alt=''/>
            {
                    !cartItems[id]? <img className='add' onClick={()=>addToCart(id)} src={assests.circle_plus} alt=''/>
                :<div className='food-item-counter'>
                    <img onClick={()=>removeFromCart(id)} src={assests.badge_minus} alt=''/>
                    <p>{cartItems[id]}</p>
                    <img onClick={()=>addToCart(id)} src={assests.circle_plus}alt=''/>
                    </div>
            }
        </div>
        <div className="food-item-info">
            <div className="food-item-name-rating">
                <p>{name}</p>
                <img src={assests.star} alt=''/>
            </div>
            <p className="food-item-desc">{description}</p>
            <p className="food-item-price">${price}</p>
        </div>
    </div>
  )
}

export default Fooditem
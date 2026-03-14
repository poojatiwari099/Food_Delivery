import React from "react";
import "./ExploerMenu.css";
import { menu_list } from "../../assets/assets";

// const ExploerMenu = ({ category, setCategory }) => {
//   return (
//     <div className="explore-menu" id="explore-menu">
//       <h1>Explore our menu</h1>

//       <p className="explore-menu-text">
//         Choose from a diverse menu featuring a delectable array of dishes.
//         Our mission is to satisfy your cravings and elevate your dining
//         experience, one delicious meal at a time.
//       </p>

//       <div className="explore-menu-list">
//         {menu_list.map((item, index) => {
//           return (
//             <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={item.id} className="explore-menu-list-item">

//               <img className={category===item.menu_name?"active":""} src={item.image} alt={item.name} />
//               <p>{item.name}</p>
//             </div>

//           )
//         })}
//       </div> 
//       <hr />
//     </div>
//   );
// };

// export default ExploerMenu;




const ExploerMenu = ({ category, setCategory }) => {
  return (
    <div className="explore-menu" id="explore-menu">
      <h1>Explore our menu</h1>

      <p className="explore-menu-text">
        Choose from a diverse menu featuring a delectable array of dishes.
        Our mission is to satisfy your cravings and elevate your dining
        experience, one delicious meal at a time.
      </p>

      <div className="explore-menu-list">
        {menu_list.map((item) => (
          <div
            key={item.id}
            className={`explore-menu-list-item ${category === item.name ? "active-item" : ""
              }`}
            onClick={() =>
              setCategory(prev => (prev === item.name ? "All" : item.name))
            }
          >
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
      </div>

      <hr />
    </div>
  );
};
export default ExploerMenu
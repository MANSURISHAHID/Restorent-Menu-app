


import React from 'react';
import PropTypes from 'prop-types';

const Navbar = ({ filterItem, menuList }) => {
  return (
    <nav className='navbar'>
         <div className="btn-group">
         <button className='btn-group_item' onClick={()=>filterItem('brekfast')}>brekfast</button>
        <button className='btn-group_item' onClick={()=>filterItem('evening')}>evening</button>
        <button className='btn-group_item' onClick={()=>filterItem('dinner')}>Dinner</button>
        <button className='btn-group_item' onClick={()=>filterItem('Lunch')}>Lunch</button>
        <button className='btn-group_item' onClick={()=>filterItem('All')}>All</button>


{/*         
        {menuList.map((curElem,index)=>{
          return(
          <button className='btn-group_item'
          key={index} onClick={()=>filterItem(curElem)}>{curElem}</button>
          )
        })
      } */}


      </div>
    </nav>
  );
};

Navbar.propTypes = {
  filterItem: PropTypes.func.isRequired,
  menuList: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default Navbar;

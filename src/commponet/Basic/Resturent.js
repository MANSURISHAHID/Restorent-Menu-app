import React, { useState } from 'react'
import './style.css'
import Navbar from './Navbar'
import Menu from './Menuapi'
import Menucard from './Menucard'

const uniList = [
  new Set(
    Menu.map((curElem) => {
      return curElem.category;
    })
  ),
  "All",
];

console.log(uniList);


const Resturent = () => {

  const [menuData, setMenuData] = useState(Menu);
  const [menuList, setMenuList] = useState(uniList);

  const filterItem = (category) => {
      
     if(category === "All"){
       setMenuData(Menu);
       return;
     }

    const updatedList = Menu.filter((curElem) => {
      return curElem.category === category;

    });
    setMenuData(updatedList);
  };

  return (

    <>
      <Navbar filterItem={filterItem}  menuList={menuList}/>
      <Menucard menuData={menuData} />
    </>
  )
}

export default Resturent;

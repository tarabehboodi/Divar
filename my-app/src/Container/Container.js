import React from 'react';
import SideBar from '../SideBar/SideBar';
import CartItems from '../CartItems/CartItems';
import './Container.css';

const Container = () => {
    return (
        <div className="container">
            <SideBar />
            <CartItems />
        </div>
    );
};

export default Container;

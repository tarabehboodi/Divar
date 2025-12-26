import React from 'react';
import {useParams} from 'react-router-dom'
import {dummyData} from '../dummyData/dummyData'
import "./ItemPage.css";

const ItemPage = () =>{

    const {id} = useParams()

    const product  = dummyData.find((item,index) => index === Number(id))

    return(
        <div className="item-page-wrapper">
            <div className="item-img-container">
                <img src={product?.data?.images[0]} alt={product?.data?.title} />
            </div>
            <div className="item-info">
                <h1 className="item-title">{product?.data?.title}</h1>
                <p className="item-price">قیمت: {product?.data?.price?.value}</p>
                <div className="item-meta">
                    <span>شهر: {product?.data?.city}</span>
                    <span>تاریخ: {product?.data?.date}</span>
                </div>
                <p className="item-description">{product?.data?.description}</p>
            </div>
        </div>

    )
}

export default ItemPage
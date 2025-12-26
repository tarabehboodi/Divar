import React from 'react';
import logo from '../Image/logo.svg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faComments, faQuestionCircle, faPlus, faBars, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import './Header.css';

const Header = () => {
  return (
    <header className="header">

      <div className="logo">
        <img src={logo} alt="دیوار" />
      </div>

      <button className="location-btn">
        <FontAwesomeIcon icon={faMapMarkerAlt} /> قزوین
      </button>

      <button className="categories-btn">
        <FontAwesomeIcon icon={faBars} /> دسته‌ها
      </button>

      <input type="text" className="search-input" placeholder="جستجو در دیوار..." />

      <div className="right-buttons">
        <button><FontAwesomeIcon icon={faUser} /> دیوار من</button>
        <button><FontAwesomeIcon icon={faComments} /> چت و تماس</button>
        <button><FontAwesomeIcon icon={faQuestionCircle} /> پشتیبانی</button>
        <button className="post-btn"><FontAwesomeIcon icon={faPlus} /> ثبت آگهی</button>
      </div>
    </header>
  );
};

export default Header;

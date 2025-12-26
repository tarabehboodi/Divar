import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faBuilding,faCar,faMobileAlt,faCouch,faTools,faTshirt,faGamepad,faUsers,faIndustry,faBriefcase} from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faLinkedin, faTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons';



import './SideBar.css';

const SideBar = () => {

  const [activeCategory , setActiveCategory] = useState(null)
  return (
    <div>
      <div className="sidebar">
        <p className="sidebar-title">دسته‌ها</p>
        <button onClick={() => setActiveCategory(activeCategory === "املاک" ? null : "املاک")}><FontAwesomeIcon icon={faBuilding} /> املاک</button>
        {activeCategory == "املاک" && <div className="sub-menu">
          <button>فروش مسکونی</button>  
          <button>اجاره مسکونی</button>
          <button>اجاره کوتاه مدت</button>
        </div>}
        <button onClick={() => setActiveCategory(activeCategory === "وسایل نقلیه" ? null : "وسایل نقلیه")}><FontAwesomeIcon icon={faCar} /> وسایل نقلیه </button>
        {activeCategory == "وسایل نقلیه" && <div className="sub-menu">
          <button>خودرو</button>  
          <button>موتور سیکلت</button>
          <button>قطعات یدکی</button>
          <button>قایق</button>
        </div>}
        <button onClick={() => setActiveCategory(activeCategory === "کالای دیجیتال" ? null : "کالای دیجیتال")}><FontAwesomeIcon icon={faMobileAlt} /> کالای دیجیتال</button>
        {activeCategory == "کالای دیجیتال" && <div className="sub-menu">
          <button>رایانه</button>  
          <button>تبلت و موبیل</button>
          <button> کنسول</button>
          <button>تلفن رومیزی</button>
        </div>}
        <button onClick={() => setActiveCategory(activeCategory === "خانه وآشپزخانه" ? null : "خانه وآشپزخانه")}><FontAwesomeIcon icon={faCouch} /> خانه و آشپزخانه</button>
        {activeCategory == "خانه وآشپزخانه" && <div className="sub-menu">
          <button>لوازم خانگی</button>  
          <button>نور و روشنایی</button>
          <button> فرش</button>
          <button> تهویه</button>
        </div>}
        <button onClick={() => setActiveCategory(activeCategory === "خدمات" ? null : "خدمات")}><FontAwesomeIcon icon={faTools} /> خدمات</button>
        {activeCategory == "خدمات" && <div className="sub-menu">
          <button>نظافت</button>  
          <button>آموزشی</button>
          <button>باغبانی</button>
          <button> مالی</button>
        </div>}
        <button onClick={() => setActiveCategory(activeCategory === "وسایل شخصی" ? null : "وسایل شخصی")}><FontAwesomeIcon icon={faTshirt} /> وسایل شخصی</button>
        {activeCategory == "وسایل شخصی" && <div className="sub-menu">
          <button>کیف</button>  
          <button>کفش</button>
          <button>لباس</button>
          <button> زیوآلات</button>
        </div>}
        <button onClick={() => setActiveCategory(activeCategory === "سرگرمی و فراغت" ? null : "سرگرمی و فراغت")}><FontAwesomeIcon icon={faGamepad} /> سرگرمی و فراغت</button>
        {activeCategory == "سرگرمی و فراغت" && <div className="sub-menu">
          <button>بلیت</button>  
          <button>کتاب</button>
          <button>حیوانات</button>
          <button>اسکیت</button>
        </div>}
        <button onClick={() => setActiveCategory(activeCategory === "اجتماعی" ? null : "اجتماعی")}><FontAwesomeIcon icon={faUsers} /> اجتماعی</button>
        {activeCategory == "اجتماعی" && <div className="sub-menu">
          <button>رویداد</button>  
          <button>اجتماعی</button>
          <button>گم شده</button>
        </div>}
        <button onClick={() => setActiveCategory(activeCategory === "تجهیزات و صنعتی" ? null : "تجهیزات و صنعتی")}><FontAwesomeIcon icon={faIndustry} /> تجهیزات و صنعتی</button>
        {activeCategory == "تجهیزات و صنعتی" && <div className="sub-menu">
          <button>مصالح</button>  
          <button>ابزارآلات</button>
          <button>ساختمان</button>
        </div>}
        <button onClick={() => setActiveCategory(activeCategory === "استخدام و کاریابی" ? null : "استخدام و کاریابی")}><FontAwesomeIcon icon={faBriefcase} /> استخدام و کاریابی</button>
        {activeCategory == "استخدام و کاریابی" && <div className="sub-menu">
          <button>آموزشی</button>  
          <button>درمانی</button>
          <button>هنری</button>
        </div>}
      </div>

      <div className="price-filter">
        <div className="price-inputs">
          <p>(تومان) قیمت</p>     
          <input type="text" placeholder="تومان"/>
          <p>از</p>
          <input type="text" placeholder="تومان"/>
          <p>تا</p>
        </div>
        <div className="photo-toggle">
          <div className="drag-toggle">
            <div className="track">
              <div className="thumb"></div>
            </div>
          </div>
          <p>عکس دار</p>
        </div>
      </div>

      <div>
        <ul>
          <li>
            <a href='google.com'>درباره دیوار</a>
            <a href='google.com'>دریافت برنامه</a>
            <a href='google.com'>اتاق خبر</a>
          </li>
          <li>
            <a href='google.com'>دیوار حرفه ای</a>
            <a href='google.com'>گزارش آسیب پذیری</a>
          </li>
          <li>
            <a href='google.com'>دیواری شو</a>
            <a href='google.com'>پشتیبانی قوانین</a>
          </li>
          <li>
            <div className="social-icons">
              <FontAwesomeIcon icon={faYoutube} />
              <FontAwesomeIcon icon={faLinkedin} />
              <FontAwesomeIcon icon={faTwitter} />
              <FontAwesomeIcon icon={faInstagram} />
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SideBar;

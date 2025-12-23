import React from 'react';
import './newscard.css'
import { FaRegBookmark } from "react-icons/fa";
import { FaBookmark } from "react-icons/fa";
import { useState } from 'react';
import { CiShare2 } from "react-icons/ci";
const NewsCard = ({news}) => {
      const {
    title,
    thumbnail_url,
    total_view,
    rating,
    author,
    details,
  } = news;
const [bookMark, setBookMark]= useState(false);
    return (
        <div className="news-card">

            <div className="flex items-center justify-between p-3  bg-[#e3e2e2]">
      {/* thumbnail */}        <div className="author p-2 rounded flex items-center gap-3">
        
          <img src={author.img} alt={author.name} />
          <div>
            <p className="author-name">{author.name}</p>
            <p className="date">
              {new Date(author.published_date).toDateString()}
            </p>
          </div>
          </div>
          <div className="flex" onClick={() => setBookMark(!bookMark)}>
         {
            bookMark ? <FaBookmark /> : <FaRegBookmark />
         }  
         <CiShare2 />
          </div>
        </div>
      <img src={thumbnail_url} alt="news" className="news-img" />

      <div className="news-content">
        {/* title */}
        <h3 className="news-title">{title}</h3>

        {/* author */}


        {/* short details */}
        <p className="news-desc">
          {details.slice(0, 120)}...
        </p>

        {/* footer */}
        <div className="news-footer">
          <span>⭐ {rating.number}</span>
          <span>👁 {total_view}</span>
        </div>
      </div>
    </div>
    );
};

export default NewsCard;
import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../NewsCard/NewsCard';

const CategoryNews = () => {

    const data = useLoaderData();
const [categoryNews, setCategoryNews] = useState([])
    const {id} =useParams()
   console.log(data, id);


   useEffect(()=>{

    if(id == "0"){

        setCategoryNews(data);
        return;
    }
    else if( id== "1"){
         const filteredNews = data.filter((news)=>news.others.is_today_pick  == true);
console.log(filteredNews);
setCategoryNews (filteredNews);
    }
else{
    const filteredNews = data.filter((news)=>  news.category_id == id);
console.log(filteredNews);

setCategoryNews(filteredNews);
}


   },[data, id]

   )
    return (
        <div className="">
        <div>
            <h2 className='font-bold '>Total <span className='text-secondary'>{categoryNews.length}</span> news found</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 mb-4">

            {
                categoryNews.map(news => <NewsCard key={news.id} news={news}></NewsCard>)
            }
        </div>
        </div>
    );
};

export default CategoryNews;
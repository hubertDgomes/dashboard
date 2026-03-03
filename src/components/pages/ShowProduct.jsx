import React, { useEffect, useState } from "react";
import Cards from "../Cards";

const ShowProduct = () => {
  const [data, setData] = useState([]);


  const handleDelete = (id) => {
    setData((prevData) => prevData.filter((item) => item._id !== id));
  };

  
  useEffect(() => {
    fetch("https://productapi-4ccz.onrender.com/product/show")
    .then((res) => res.json())
    .then((data) => setData(data));
  }, []);
  
  return (
    <>
      {data.length > 0 ? (
        <div className="flex flex-wrap gap-x-[20px]">
          {data.map((item) => (
            <Cards
              key={item._id}
              onDelete={handleDelete}
              img={item.image}
              name={item.name}
              description={item.description}
              id={item._id}
            />
          ))}
        </div>
      ) : (
        <h1>Nothing has in the database yet.</h1>
      )}
    </>
  );
};

export default ShowProduct;

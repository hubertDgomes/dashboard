import React from "react";

const Cards = ({ img, name, description, id, onDelete }) => {
  const handleDlt = async (id) => {
    const res = await fetch(`https://productapi-4ccz.onrender.com/product/del/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      onDelete(id);
    } else {
      alert("Delete failed");
    }
  };
  return (
    <>
      <div className="card bg-base-100 w-90 shadow-sm">
        <figure>
          <img src={img} />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{name}</h2>
          <p>{description}</p>
          <div className="card-actions justify-end">
            <button
              onClick={() => handleDlt(id)}
              className="btn btn-outline btn-warning"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cards;

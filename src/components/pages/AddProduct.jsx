import React, { useState } from "react";
import Inputs from "../Inputs";
import axios from "axios";

const AddProduct = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [ram, setRam] = useState("");
  const [storage, setStorage] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please select an image!");
      return;
    }

    const formData = new FormData();

    formData.append("name", name);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("price", price);
    formData.append("size", size);
    formData.append("color", color);
    formData.append("ram", ram);
    formData.append("storage", storage);
    formData.append("image", image);

    try {
      const res = await axios.post(
        "https://productapi-4ccz.onrender.com/product/send",
        formData
      );

      alert("Product Submitted Successfully ✅");

    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="m-auto">
      <h1 className="py-[30px] text-center text-6xl">
        Add your product
      </h1>

      <div className="flex flex-col items-center">

        <form onSubmit={handleSubmit}>
          <Inputs
            onChange={(e) => setName(e.target.value)}
            titles="Name"
            placeholder="Enter product name"
          />

          <Inputs
            onChange={(e) => setDescription(e.target.value)}
            titles="Description"
            placeholder="Write description"
          />

          <Inputs
            onChange={(e) => setCategory(e.target.value)}
            titles="Category"
            placeholder="Product category"
          />

          <div className="my-2">
            <label>Image</label>
            <input
              type="file"
              name="image"
              onChange={(e) => setImage(e.target.files[0])}
              className="border p-2 w-full"
            />
          </div>

          <Inputs
            onChange={(e) => setPrice(e.target.value)}
            titles="Price"
            placeholder="Product price"
          />

          <Inputs
            onChange={(e) => setSize(e.target.value)}
            titles="Size"
            placeholder="Product size"
          />

          <Inputs
            onChange={(e) => setColor(e.target.value)}
            titles="Color"
            placeholder="Product color"
          />

          <Inputs
            onChange={(e) => setRam(e.target.value)}
            titles="RAM"
            placeholder="Product RAM"
          />

          <Inputs
            onChange={(e) => setStorage(e.target.value)}
            titles="Storage"
            placeholder="Product storage"
          />

          <button type="submit" className="btn mt-4">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
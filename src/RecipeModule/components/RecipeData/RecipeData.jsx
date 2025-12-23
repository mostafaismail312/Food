import { useEffect, useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import styles from "./RecipeData.module.css";

export default function RecipeData() {
  const [AllCategories, setAllCategories] = useState([]);
  const [AllTags, setAllTags] = useState([]);
  const [AllRecipes, setAllRecipes] = useState([]);

  const appendToFormData = (data) => {
    let formData = new FormData();
    formData.append("name", data.name);
    formData.append("description ", data.description);
    formData.append("price ", data.price);
    formData.append("tagId ", data.tagId);
    formData.append("categoriesIds", data.categoriesIds);
    formData.append("recipeImage", data.recipeImage[0]);

    console.log(formData);
    // 111
  };
  const onSubmit = async (data) => {
    const recipeData = appendToFormData(data);
    try {
      const response = await axios.post(
        "https://upskilling-egypt.com:3006/api/v1/Recipe/",
        recipeData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setAllRecipes(recipeData);
      console.log("Recipe added:", recipeData);
    } catch (error) {
      console.error(error);
    }
  };
  const getAllCategories = async () => {
    try {
      let response = await axios.get(
        "https://upskilling-egypt.com:3006/api/v1/Category/?pageSize=12&pageNumber=1",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Cache-Control": "no-cache",
          },
        }
      );
      setAllCategories(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getAllTags = async () => {
    try {
      let response = await axios.get(
        "https://upskilling-egypt.com:3006/api/v1/Recipe/",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Cache-Control": "no-cache",
          },
        }
      );
      setAllTags(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAllCategories();
    getAllTags();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (
    <>
      <div
        className="container-recipe px-5 py-4 rounded-5 mx-3 d-flex  justify-content-between align-items-center "
        style={{ backgroundColor: "#f0ffef" }}
      >
        <div>
          <h2>
            Fill the <span className=" text-success">Recipes</span> !
          </h2>
          <p>
            you can now fill the meals easily using the table and form , click
            here and sill it with the table !
          </p>
        </div>
        <button className="btn btn-success text-white text-end px-4 ">
          {" "}
          Fill Recipes <i className="fa-solid fa-arrow-right "></i>{" "}
        </button>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-4 bg-white rounded shadow-sm w-75 mt-5 m-auto"
      >
        {/* Recipe Name */}
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Recipe Name"
            {...register("name", {
              required: "The name field is required.",
            })}
          />
          {errors.name && (
            <small className="text-danger">{errors.name.message}</small>
          )}
        </div>

        {/* Tag */}
        <div className="mb-3">
          <select
            className="form-select"
            {...register("tagId", {
              required: "The tagId field is required.",
            })}
          >
            <option value="">Select Tag</option>
            {AllTags.map((tag) => (
              <option key={tag.id} value={tag.id}>
                {tag.name}
              </option>
            ))}
          </select>
          {errors.tagId && (
            <small className="text-danger">{errors.tagId.message}</small>
          )}
        </div>

        {/* Price */}
        <div className="mb-3 position-relative">
          <input
            type="number"
            className="form-control pe-5"
            placeholder="350"
            {...register("price", {
              required: "The price field is required.",
              min: { value: 1, message: "Price must be greater than 0" },
            })}
          />

          {errors.price && (
            <small className="text-danger">{errors.price.message}</small>
          )}
        </div>

        {/* Category */}
        <div className="mb-3">
          <select
            className="form-select"
            {...register("categoriesIds", {
              required: "The categoriesIds field is required.",
            })}
          >
            <option value="">Select Category</option>
            {AllCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.categoriesIds && (
            <small className="text-danger">
              {errors.categoriesIds.message}
            </small>
          )}
        </div>

        {/* Description */}
        <div className="mb-3">
          <textarea
            className="form-control"
            rows="4"
            placeholder="Description"
            {...register("description", {
              required: "The description field is required.",
              minLength: {
                value: 10,
                message: "Description must be at least 10 characters",
              },
            })}
          />
          {errors.description && (
            <small className="text-danger">{errors.description.message}</small>
          )}
        </div>

        {/* Upload Image */}
        <div className={styles.wrapper}>
          <input
            type="file"
            id="fileUpload"
            className={styles.fileInput}
            accept="image/*"
            {...register("recipeImage", {
              required: "Image is required",
            })}
          />

          <label htmlFor="fileUpload" className={styles.uploadBox}>
            <span className={styles.icon}>↑</span>
            <span className={styles.text}>
              Drag & Drop or{" "}
              <span className={styles.highlight}>Choose an Image</span>
            </span>
          </label>

          {errors.recipeImage && (
            <small className="text-danger d-block mt-1">
              {errors.recipeImage.message}
            </small>
          )}
        </div>

        {/* Buttons */}
        <div className="d-flex justify-content-end gap-3 mt-4">
          <button type="button" className="btn btn-outline-success px-4">
            Cancel
          </button>
          <button type="submit" className="btn btn-success px-4">
            Save
          </button>
        </div>
      </form>
    </>
  );
}

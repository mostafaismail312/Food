import React, { createContext, useState, useContext } from "react";

// إنشاء الـ context
const AppContext = createContext();

// الـ provider الخاص بالـ context
export const AppProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [recipes, setRecipes] = useState([]);

  // دوال لإضافة أو تعديل البيانات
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
      setAllData(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAllCategories();
  }, []);

  const addRecipe = (recipe) => {
    setRecipes((prevRecipes) => [...prevRecipes, recipe]);
  };

  return (
    <AppContext.Provider
      value={{ categories, recipes, addCategory, addRecipe }}
    >
      {children}
    </AppContext.Provider>
  );
};

// دالة لاستخدام الـ context في أي component
export const useAppContext = () => useContext(AppContext);

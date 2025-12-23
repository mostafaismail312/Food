import "@fortawesome/fontawesome-free/css/all.min.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "./App.css";
import ChangePass from "./AuthModule/components/ChangePass/ChangePass";
import ForgetPass from "./AuthModule/components/ForgetPass/ForgetPass";
import Login from "./AuthModule/components/Login/Login";
import Register from "./AuthModule/components/Register/Register";
import Reset from "./AuthModule/components/Reset/Reset";
import VerifyAcount from "./AuthModule/components/VerifyAcount/VerifyAcount";
import CatergeriesList from "./CatergeriesModule/components/CatergeriesList/CatergeriesList";
import CatergeyData from "./CatergeriesModule/components/CatergeyData/CatergeyData";
import RecipeList from "./RecipeModule/components/RecipeList/RecipeList";
import AuthLayout from "./Shared/components/AuthLayout/AuthLayout";
import RecipeData from "./RecipeModule/components/RecipeData/RecipeData";
import MasterLayout from "./Shared/components/MasterLayout/MasterLayout";
import NotFound from "./Shared/components/NotFound/NotFound";
import UsersData from "./UsersModule/compoents/UsersData/UsersData";
import Dashbord from "./DashbordModuel/components/Dashbord/Dashbord";
import ProtectRoute from "./Shared/components/ProtectRoute/ProtectRoute";

function App() {
  const routes = createBrowserRouter([
    {
      path: "",
      element: <AuthLayout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Login /> },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
        { path: "reset-pass", element: <Reset /> },
        { path: "Change-pass", element: <ChangePass /> },
        { path: "forget-pass", element: <ForgetPass /> },
        { path: "verify-acount", element: <VerifyAcount /> },
      ],
    },
    {
      path: "Dashbord",

      element: (
        <ProtectRoute>
          {" "}
          <MasterLayout />
        </ProtectRoute>
      ),
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Dashbord /> },
        { path: "Dashbord", element: <Dashbord /> },
        { path: "recipes", element: <RecipeList /> },
        { path: "recipe-data", element: <RecipeData /> },
        { path: "reset-pass", element: <Reset /> },
        { path: "categories", element: <CatergeriesList /> },
        { path: "categor-data", element: <CatergeyData /> },
        { path: "Users", element: <UsersData /> },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={routes}></RouterProvider>
      <ToastContainer />
    </>
  );
}

export default App;

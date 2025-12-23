import React from "react";
import Header from "../../../Shared/components/Header/Header";
import headimg from "../../../assets/images/re2.png";
import { useEffect, useState } from "react";
import axios from "axios";

export default function CatergeriesList() {
  const [allData, setAllData] = useState([]);
  const [openId, setOpenId] = useState(null);
  const BASE_URL = "https://upskilling-egypt.com:3006/";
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
  return (
    <>
      <Header
        title={"Categories Item"}
        des={
          "You can now add your items that any user can order it from the Application and you can edit"
        }
        imgUrl={headimg}
      />
      <div className="card border-0 shadow-sm">
        <div className="card-body">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h5 className="mb-0">Categories Table Details</h5>
              <small className="text-muted">You can check all details</small>
            </div>
            <button className="btn btn-success">Add New Category</button>
          </div>
          {/* Table */}
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead className="table-light py-4">
                <tr>
                  <th>Id</th>
                  <th>name</th>
                  <th>creationDate</th>

                  <th></th>
                </tr>
              </thead>
              <tbody className="w-100">
                {allData.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>

                    <td>{item.creationDate}</td>

                    <td className="text-end position-relative">
                      <button
                        className="btn "
                        onClick={() =>
                          setOpenId(openId === item.id ? null : item.id)
                        }
                      >
                        {" "}
                        <i class="fa-solid fa-ellipsis"></i>
                      </button>
                      {openId === item.id && (
                        <div
                          className="dropdown-menu show"
                          style={{ right: 0, left: "auto" }}
                        >
                          <button className="dropdown-item">
                            <i class="fa-regular fa-eye text-success"></i> View
                          </button>
                          <button className="dropdown-item">
                            <i class="fa-solid fa-pencil text-success"></i> Edit
                          </button>
                          <button className="dropdown-item text-danger">
                            <i class="fa-solid fa-trash text-success"></i>{" "}
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

"use client";

import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";

export default function StudentsTable() {
  const [rows, setRows] = React.useState([
    { id: 1, name: "Rahul", age: 20, course: "Full Stack", DOB: "1/10/1990", DOJ: "1 june 2025", Registration: "1/10/2025", status: "Present" },
    { id: 2, name: "Priya", age: 22, course: "Full Stack", DOB: "1/10/2005", DOJ: "1 june 2025", Registration: "10/6/202", status: "Present" },
    { id: 3, name: "Amit", age: 21, course: "Full Stack", DOB: "1/10/1996", DOJ: "1 june 2025", Registration: "9/10/2025", status: "Present" },
    { id: 4, name: "Lucky", age: 25, course: "Full Stack", DOB: "1/10/1998", DOJ: "1 june 2025", Registration: "1/10/2025", status: "Present" },
    { id: 5, name: "Uma", age: 22, course: "Full Stack", DOB: "1/10/1999", DOJ: "1 june 2025", Registration: "1/7/2025", status: "Present" },
    { id: 6, name: "Monika", age: 22, course: "Full Stack", DOB: "1/10/1990", DOJ: "1 june 2025", Registration: "1/4/2025", status: "Present" },
    { id: 7, name: "Ravi", age: 22, course: "Full Stack", DOB: "1/10/2000", DOJ: "1 june 2025", Registration: "1/8/2025", status: "Present" },
    { id: 8, name: "Nikhil", age: 22, course: "Full Stack", DOB: "1/10/1999", DOJ: "1 june 2025", Registration: "1/10/2025", status: "Present" },
    { id: 9, name: "Vicky", age: 22, course: "Full Stack", DOB: "1/10/1990", DOJ: "1 june 2025", Registration: "1/10/2025", status: "Present" },
    { id: 10, name: "Akshat", age: 22, course: "Full Stack", DOB: "1/10/1999", DOJ: "1 june 2025", Registration: "1/9/2025", status: "Present" },
    { id: 11, name: "Ronak", age: 22, course: "Full Stack", DOB: "1/10/1994", DOJ: "1 june 2025", Registration: "1/10/2025", status: "Present" },
    { id: 12, name: "Poonam", age: 22, course: "Full Stack", DOB: "1/10/1995", DOJ: "1 june 2025", Registration: "1/10/2025", status: "Present" },
    { id: 13, name: "Mahi", age: 22, course: "Full Stack", DOB: "1/10/1996", DOJ: "1 june 2025", Registration: "1/10/2025", status: "Present" },
    { id: 14, name: "Harshal", age: 22, course: "Full Stack", DOB: "1/10/1996", DOJ: "1 june 2025", Registration: "1/10/2025", status: "Present" },
    { id: 15, name: "Shubham", age: 22, course: "Full Stack", DOB: "1/10/1999", DOJ: "1 june 2025", Registration: "1/10/2025", status: "Present" },

  ]);

  const handleStatusToggle = (id) => {
    setRows((prevRows) =>
      prevRows.map((row) =>
        row.id === id
          ? { ...row, status: row.status === "Present" ? "Absent" : "Present" }
          : row
      )
    );
  };

  const columns = [
    { field: "id", headerName: "ID", width: 90 },
    { field: "name", headerName: "Name", width: 150 },
    { field: "age", headerName: "Age", width: 110 },
    { field: "course", headerName: "Course", width: 150 },
    { field: "DOB", headerName: "Date of Birth", width: 150 },
    { field: "DOJ", headerName: "Date of Joining", width: 150 },
    { field: "Registration", headerName: "Date of Registration", width: 150 },
    {
      field: "status",
      headerName: "Status",
      width: 160,
      renderCell: (params) => {
        const isPresent = params.row.status === "Present";
        return (
          <button
            className={`px-4 py-1 rounded-md text-white font-semibold transition-colors duration-200 ${isPresent
              ? "bg-green-500 hover:bg-green-600"
              : "bg-red-500 hover:bg-red-600"
              }`}
            onClick={() => handleStatusToggle(params.row.id)}
          >
            {params.row.status}
          </button>
        );
      },
    },
  ];

  return (
    <div className="w-11/12 mx-auto mt-14 bg-white shadow-lg rounded-xl p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Student Attendance</h1>
      <div style={{ height: "auto", width: "80%", marginLeft: "19%" }}>

          <div>
            <h1 className="registration-completed_box">Registration Completed......</h1>
          </div>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSize={5}
          checkboxSelection
          getRowClassName={(params) =>
            params.row.status === "Present" ? "row-present" : "row-absent"
          }
          sx={{
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "#f3f4f6",
              fontWeight: "bold",
            },
            "& .MuiDataGrid-row:hover": {
              backgroundColor: "#4c7fb2ff !important",
            },
            "& .row-present": {
              backgroundColor: "#dcfce7 !important",
            },
            "& .row-absent": {
              backgroundColor: "#dc3131ff !important",
            },
          }}
        />
      </div>
    </div>
  );
}

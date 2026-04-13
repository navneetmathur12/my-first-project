"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaEdit, FaTrash } from "react-icons/fa";

const Page = () => {
  const students = [
    { SRNO: "01", StudentID: "VES01", name: "Rahul Sharma", Status: "Present", Action: "Edit/Delete" },
    { SRNO: "02", StudentID: "VES02", name: "Pooja Singh", Status: "Absent", Action: "Edit/Delete" },
    { SRNO: "03", StudentID: "VES04", name: "Amit Kumar", Status: "Present", Action: "Edit/Delete" },
    { SRNO: "04", StudentID: "VES05", name: "Neha Verma", Status: "Present", Action: "Edit/Delete" },
    { SRNO: "05", StudentID: "VES06", name: "Ravi Yadav", Status: "Absent", Action: "Edit/Delete" },
    { SRNO: "06", StudentID: "VES07", name: "Sonia Gupta", Status: "Present", Action: "Edit/Delete" },
    { SRNO: "07", StudentID: "VES08", name: "Ankit Sharma", Status: "Absent", Action: "Edit/Delete" },
    { SRNO: "08", StudentID: "VES09", name: "Kiran Patel", Status: "Present", Action: "Edit/Delete" },
    { SRNO: "09", StudentID: "VES010", name: "Vikas Mehta", Status: "Absent", Action: "Edit/Delete" },
    { SRNO: "10", StudentID: "VES011", name: "Lucky Mathur", Status: "Absent", Action: "Edit/Delete" },
    { SRNO: "11", StudentID: "VES012", name: "Uma Jadhav", Status: "Present", Action: "Edit/Delete" },
    { SRNO: "12", StudentID: "VES013", name: "Monika", Status: "Absent", Action: "Edit/Delete" },
    { SRNO: "13", StudentID: "VES014", name: "Nikhil", Status: "Present", Action: "Edit/Delete" },
    { SRNO: "14", StudentID: "VES015", name: "Prince", Status: "Present", Action: "Edit/Delete" },
    { SRNO: "15", StudentID: "VES016", name: "Ronak", Status: "Absent", Action: "Edit/Delete" },
    { SRNO: "16", StudentID: "VES017", name: "Jayant", Status: "Absent", Action: "Edit/Delete" },
    { SRNO: "16", StudentID: "VES017", name: "Jayant", Status: "Absent", Action: "Edit/Delete" },
    { SRNO: "16", StudentID: "VES017", name: "Jayant", Status: "Absent", Action: "Edit/Delete" },
    { SRNO: "16", StudentID: "VES017", name: "Jayant", Status: "Absent", Action: "Edit/Delete" },

    { SRNO: "16", StudentID: "VES017", name: "Jayant", Status: "Absent", Action: "Edit/Delete" },
  ];

  const [selected, setSelected] = useState([]);

  const handleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selected.length === students.length) {
      setSelected([]);
    } else {
      setSelected(students.map((stu) => stu.StudentID));
    }
  };

  return (
    <div className="ves_main">
      <div className="section9_main">
        <div className="class_container">
          <div className="section9_wr">
            <div className="form_flx">
              <div>
                <h1 className="heading_9">Students List</h1>
              </div>
              <div>
                <Link href="/NewStudent" className="New_Studentform">
                  New Student
                </Link>
              </div>
            </div>

            <div className="table_container">
              <table className="table_tag">
                <thead>
                  <tr>
                    <th>
                      <input
                        type="checkbox"
                        checked={selected.length === students.length}
                        onChange={handleSelectAll}
                      />
                    </th>
                    <th>SR No.</th>
                    <th>Student ID</th>
                    <th>Student Name</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((stu, index) => (
                    <tr key={index}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selected.includes(stu.StudentID)}
                          onChange={() => handleSelect(stu.StudentID)}
                        />
                      </td>
                      <td>{stu.SRNO}</td>
                      <td>{stu.StudentID}</td>
                      <td>{stu.name}</td>
                      <td>
                        <span
                          style={{
                            padding: "4px 8px",
                            borderRadius: "4px",
                            color: "white",
                            backgroundColor:
                              stu.Status === "Present" ? "green" : "red",
                          }}
                        >
                          {stu.Status}
                        </span>
                      </td>
                      <td style={{}}>
                        <FaEdit style={{ cursor: "pointer", color: "lightgreen" }} />
                        <FaTrash style={{ cursor: "pointer", color: "red" }} />
                        <span style={{ marginLeft: "5px" }}>{stu.Action}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* <pre>Selected: {JSON.stringify(selected, null, 2)}</pre> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;

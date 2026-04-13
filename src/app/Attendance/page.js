import React from "react"
import { CiFilter } from "react-icons/ci";

const Page = () => {
  const employees = [
    { id: "0022", name: "Prince", email: "Approved", dob: "12/08/2005", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0023", name: "Akash", email: "Approved", dob: "12/08/2006", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0024", name: "Jayant", email: "Pendding", dob: "12/08/2007", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0025", name: "Lucky", email: "Approved", dob: "12/08/2006", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Shubham", email: "Pendding", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "vicky", email: "Pendding", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Harshal", email: "Approved", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Chotu", email: "Pendding", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Mohit", email: "Approved", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Rohit", email: "Approved", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Suresh", email: "Approved", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Ramesh", email: "Pendding", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Ravi", email: "Pendding", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Neet", email: "Approved", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Kavita", email: "Approved", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Priya", email: "Approved", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Don", email: "Pendding", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Rocky", email: "Pendding", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Pushpa", email: "Approved", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Chotu", email: "Approved", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Nayan", email: "Approved", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Puja", email: "Pendding", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },
    { id: "0026", name: "Sonam", email: "Pendding", dob: "12/08/2008", Role: "11Am", Checkin: "5:00Pm", CheckOut: "8 Hours" },

  ];

  return (
    <div className="dashboard">
      <div className="section4_main">
        <div className="container">
          <div className="section4_wr">


            {/* Employees Table */}
            <div className="employee_list">
              <div className="attendance_list_heading">
                <h1 className="heading_attend">Attandence</h1>
              </div>
              <div className="employee_flex">
                <div className="Filter_button">
                  <CiFilter className="filter_btn1" />
                  <a href="#">Filter</a> 
                </div>
                <div>
                  <p className="months_set">Months</p>
                  <input type="date" placeholder="Start" className='attendmonths_Set'></input>

                </div>
              </div>


              <div className="table_1wrapper">
                <table className="table_1">
                  <thead>
                    <tr>
                      <th>Sr no.. </th>
                      <th>Name</th>
                      <th>Leave Status</th>
                      <th>Date</th>
                      <th>In Time</th>
                      <th>Out Time</th>
                      <th>Total Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map((emp, i) => (
                      <tr key={i}>
                        <td>{emp.id}</td>
                        <td>{emp.name}</td>
                        <td>{emp.email}</td>
                        <td>{emp.dob}</td>
                        <td>{emp.Role}</td>
                        <td>{emp.Checkin}</td>
                        <td>{emp.CheckOut}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>



            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;

"use client";
import React from "react";
import { PiStudentFill } from "react-icons/pi";
import { GiTeacher } from "react-icons/gi";
import { RiParentFill } from "react-icons/ri";
import { SiGreatlearning } from "react-icons/si";
import { VscActivateBreakpoints } from "react-icons/vsc";
import { TiTabsOutline } from "react-icons/ti";

// Chart.js imports
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

// Register chart components
ChartJS.register(Title, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Page = () => {
  const students = 200;
  const teachers = 150;
  const parents = 100;

  const data = {
    labels: ["Students", "Teachers", "Parents"],
    datasets: [
      {
        label: "School Community",
        data: [students, teachers, parents],
        backgroundColor: ["#36A2EB", "#FF6384", "#FFCE56"],
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: {
        display: true,
        text: "School Community Distribution",
      },
    },
  };

  return (
    <div>
      <div className="section3_homepage">
        <div className="section3_wr">
          <div className="part_1">

            <div className="box_1">
              <div className="border_rgt">
                <PiStudentFill />
                <h1 className="heading_3">Total Students</h1>
              </div>
              <div className="inner_btn">
                <h1 className="amount_set">{students.toLocaleString()}</h1>
              </div>
            </div>

            <div className="box_1">
              <div className="border_rgt">
                <VscActivateBreakpoints />
                <h1 className="heading_3">Active Students</h1>
              </div>
              <div>
                <h1 className="amount_set">{teachers.toLocaleString()}</h1>
              </div>
            </div>

            <div className="box_1">
              <div className="border_rgt">
                <RiParentFill />
                <h1 className="heading_3">Present Students</h1>
              </div>
              <div>
                <h1 className="amount_set">{parents.toLocaleString()}</h1>
              </div>
            </div>

            <div className="box_1">
              <div className="border_rgt">
                <TiTabsOutline />
                <h1 className="heading_3">Absent Students</h1>
              </div>
              <div>
                <h1 className="amount_set">50</h1>
              </div>
            </div>

          </div>





        </div>

      </div>
      <div className="active_stu">
        <h1 className="active_heading">Active Students -</h1>
        <h1 className="in_set">In</h1>
      </div>
      <div className='leaves_wrapper'>

        <div className="leave_status12">
          <div>
            <h1 className='managment_head'>Leave Status</h1>
          </div>
          <div className="table_rebber">
            <table>
              <thead>
                <tr>
                  <th>Sr no</th>
                  <th>Name</th>
                  <th> Apply Date</th>
                  <th> Status </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Lucky</td>
                  <td>14/5/2005</td>
                  <td>Approved</td>

                </tr>
                <tr>
                  <td>2</td>
                  <td>Monika</td>
                  <td>15/5/2005</td>
                  <td>Approved</td>


                </tr>
                <tr>
                  <td>3</td>
                  <td>Uma</td>
                  <td>16/5/2005</td>
                  <td>Pendding</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>Nikhil</td>
                  <td>16/5/2005</td>
                  <td>Pendding</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>Prince</td>
                  <td>16/5/2005</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>Ronak</td>
                  <td>16/5/2005</td>
                  <td>Pendding</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>Shubham</td>
                  <td>16/5/2005</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>Harshal</td>
                  <td>16/5/2005</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>9</td>
                  <td>Vicky</td>
                  <td>16/5/2005</td>
                  <td>Pendding</td>
                </tr>
                <tr>
                  <td>10</td>
                  <td>Chotu</td>
                  <td>16/5/2005</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>11</td>
                  <td>Ramesh</td>
                  <td>16/5/2005</td>
                  <td>Pendding</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
        <div className='holidyas_set'>
          <div>
            <h1 className='holidays_head'>Holiday Status</h1>
          </div>

          <div>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Holiday Titile</th>
                  <th>Date</th>
                  <th>Day</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Rakshabandhan(Rakhi)</td>
                  <td>9/8/2025</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Janmashtami</td>
                  <td>18/8/2025</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Ganesh Chaturthi</td>
                  <td>27/8/2025</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>Ganesh Visarjan</td>
                  <td>5/9/2025</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>Public Holiday</td>
                  <td>15/5/2025</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>Onam</td>
                  <td>8/9/2025</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>Navratri</td>
                  <td>22/9/2025</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>8</td>
                  <td>Diwali</td>
                  <td>27/10/2025</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>9</td>
                  <td>Holi</td>
                  <td>15/3/2026</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>10</td>
                  <td>Basant Panchami</td>
                  <td>8/10/2025</td>
                  <td>Approved</td>
                </tr>
                <tr>
                  <td>11</td>
                  <td>Eid</td>
                  <td>10.11/2025</td>
                  <td>Approved</td>
                </tr>

              </tbody>
            </table>
          </div>

        </div>




      </div>

      {/* Chart Section */}
      {/* <div style={{ width: "600px", margin: "50px auto" }}>
        <Bar data={data} options={options} />
      </div> */}
    </div>
  );
};

export default Page;

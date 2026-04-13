import React from 'react'
import Link from 'next/link';

const page = () => {
    return (
        <div>

            <div className='new_studentsection'>
                <div className='newstudent_container'>
                    <div className='newstudent_wr'>


                        <div className='newstudent_top'>
                            <div>
                                <h1 className='newstudent_title'>New Student List....</h1>
                            </div>
                            <div className=''>

                                <Link href="/NewStudent" className='New_Studentform'>New Student</Link>

                            </div>
                        </div>
                        <table className='newstudent_table'>
                            <tr>
                                <th>Sr no.</th>
                                <th>Student ID</th>
                                <th>Student Name</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                            <tr>
                                <td>1</td>
                                <td>STU001</td>
                                <td className="student_name_cell">
                                    Lucky
                                </td>
                                <td>Present</td>
                                <td className="action_buttons">Edit | Delete</td>
                            </tr>

                            <tr>
                                <td>2</td>
                                <td>STU002</td>
                                <td>Ronak
                                </td>
                                <td>Absent</td>
                                <td className='action_buttons'>Edit | Delete</td>

                            </tr>
                            <tr>
                                <td>3</td>
                                <td>STU003</td>
                                <td>Prince
                                </td>
                                <td>Present</td>
                                <td className='action_buttons'>Edit | Delete</td>
                            </tr>
                            <tr>
                                <td>4</td>
                                <td>STU004</td>
                                <td>Uma
                                </td>
                                <td>Present</td>
                                <td className='action_buttons'>Edit | Delete</td>
                            </tr>
                            <tr>
                                <td>5</td>
                                <td>STU005</td>
                                <td>Monika</td>
                                <td>Present</td>
                                <td className='action_buttons'>Edit | Delete</td>
                            </tr>
                            <tr>
                                <td>6</td>
                                <td>STU006</td>
                                <td>Nikhil</td>
                                <td>Present</td>
                                <td className='action_buttons'>Edit | Delete</td>
                            </tr>
                            <tr>
                                <td>7</td>
                                <td>STU007</td>
                                <td>John</td>
                                <td>Absent</td>
                                <td className='action_buttons'>Edit | Delete</td>
                            </tr>
                            <tr>
                                <td>8</td>
                                <td>STU008</td>
                                <td>Akhil</td>
                                <td>Absent</td>
                                <td className='action_buttons'>Edit | Delete</td>
                            </tr>
                            <tr>
                                <td>9</td>
                                <td>STU009</td>
                                <td>Ramesh</td>
                                <td>Present</td>
                                <td className='action_buttons'>Edit | Delete</td>
                            </tr>
                            <tr>
                                <td>10</td>
                                <td>STU010</td>
                                <td>Suresh</td>
                                <td>Present</td>
                                <td className='action_buttons'>Edit | Delete</td>
                            </tr>
                            <tr>
                                <td>11</td>
                                <td>STU011</td>
                                <td>Ankit</td>
                                <td>Present</td>
                                <td className='action_buttons'>Edit | Delete</td>
                            </tr>
                            <tr>
                                <td>12</td>
                                <td>STU012</td>
                                <td>Priya</td>
                                <td>Present</td>
                                <td className='action_buttons'>Edit | Delete</td>
                            </tr>
                            <tr>
                                <td>13</td>
                                <td>STU013</td>
                                <td>Shubham</td>
                                <td>Present</td>
                                <td className='action_buttons'>Edit | Delete</td>
                            </tr>
                        </table>


                    </div>
                </div>
            </div>




        </div>
    )
}

export default page
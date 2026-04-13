import React from 'react'
import Link from 'next/link';


const page = () => {
    
        return (

            <div>

                <div className='leave_sectionmain'>
                    <div className='leave_container'>

                    </div>


                    <div className='apply_leavebtn'>
                        <Link href="/Apply" className='leave_btn1'>Apply Leave</Link>
                    </div>



                    <div className="table_wrapper">
                        <table className="modern_table">
                            <thead>
                                <tr>
                                    <th>Sr no.</th>
                                    <th>Apply Date</th>
                                    <th className='status_column'>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>01</td>
                                    <td>12/01/2025</td>
                                    <td className="status approved">Approved</td>
                                </tr>
                                <tr>
                                    <td>02</td>
                                    <td>12/02/2025</td>
                                    <td className="status approved">Approved</td>
                                </tr>
                                <tr>
                                    <td>03</td>
                                    <td>01/05/2025</td>
                                    <td className="status pending">Pending</td>
                                </tr>
                                <tr>
                                    <td>04</td>
                                    <td>02/02/2025</td>
                                    <td className="status approved">Approved</td>
                                </tr>
                                <tr>
                                    <td>05</td>
                                    <td>10/03/2025</td>
                                    <td className="status rejected">Rejected</td>
                                </tr>
                                <tr>
                                    <td>06</td>
                                    <td>22/04/2025</td>
                                    <td className="status rejected">Rejected</td>
                                </tr>
                                <tr>
                                    <td>07</td>
                                    <td>20/02/2025</td>
                                    <td className="status pending">Pending</td>
                                </tr>
                                <tr>
                                    <td>08</td>
                                    <td>13/08/2025</td>
                                    <td className="status approved">Approved</td>
                                </tr>
                                <tr>
                                    <td>09</td>
                                    <td>12/09/2025</td>
                                    <td className="status approved">Approved</td>
                                </tr>
                                <tr>
                                    <td>10</td>
                                    <td>15/02/2025</td>
                                    <td className="status rejected">Rejected</td>
                                </tr>
                                <tr>
                                    <td>11</td>
                                    <td>14/08/2025</td>
                                    <td className="status pending">Pending</td>
                                </tr>
                                <tr>
                                    <td>12</td>
                                    <td>12/02/2025</td>
                                    <td className="status approved">Approved</td>
                                </tr>
                                <tr>
                                    <td>13</td>
                                    <td>11/01/2025</td>
                                    <td className="status approved">Approved</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>









                </div>
            </div>










        )
    
}

export default page
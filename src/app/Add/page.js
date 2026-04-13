import React from 'react'
import Link from 'next/link';
import Image from 'next/image';



const page = () => {
    return (
        <div>

            <div className='Newholiday_section'>
                <div className='Newholiday_container'>

                    <div className='Newholiday_flex'>
                        <h1 className='holiday_head'> Add Holiday</h1>
                        <div className='items_01'>
                            <Link href="/Holiday" className='holiday_link'>Back to Holiday List</Link>
                        </div>

                    </div>
                    <div>
                        <h1 className='holiday_list_head'>List of Public holidays during the calendar year 2025</h1>
                        <p className='holiday_list_note'>Please note that the dates mentioned below are subject to change as per the Government notification.</p>
                    </div>
                    <div className='new_holiday_list'>
                        <table>
                            <tr>

                                <th>Holiday</th>
                                <th>Date</th>
                                <th>Day</th>
                            </tr>
                            <tr>
                                <td>Republic Day</td>
                                <td>January 26, 2025</td>
                                <td>Sunday</td>
                            </tr>
                            <tr>
                                <td>Mahashivratri</td>
                                <td>26 February, 2025</td>
                                <td>Wednesday</td>
                            </tr>
                            <tr>
                                <td>Holi</td>
                                <td>March 14, 2025</td>
                                <td>Friday</td>
                            </tr>
                            <tr>
                                <td>Id-ul-Fitr(Ramadan-Eid)</td>
                                <td>March 31, 2025</td>
                                <td>Monday</td>
                            </tr>
                            <tr>
                                <td>Mahavir Jayanti </td>
                                <td>10 April 2025 </td>
                                <td>Thursday</td>
                            </tr>
                            <tr>
                                <td>Good Friday </td>
                                <td>April 18, 2025</td>
                                <td>Friday</td>
                            </tr>
                            <tr>
                                <td>Buddha Purnima </td>
                                <td>12 May 2025 </td>
                                <td>Monday</td>
                            </tr>
                            <tr>
                                <td>Id-ul-Zuha (Bakri Eid) </td>
                                <td>June 07 2025 *</td>
                                <td>Saturday</td>
                            </tr>
                            <tr>
                                <td>Muharram </td>
                                <td> July 06 2025 *</td>
                                <td>Sunday </td>
                            </tr>
                            <tr>
                                <td>Independence Day </td>
                                <td>August 15, 2025</td>
                                <td>Friday</td>
                            </tr>
                            <tr>
                                <td>Ganesh Chaturthi / Vinayak
                                    Chaturthi
                                </td>
                                <td>27 August 2025 </td>
                                <td>Wednesday
                                </td>
                            </tr>
                            <tr>
                                <td>Id-e-Milad (Birthday of Prophet
                                    Mohammad)  </td>
                                <td>05 September 2025 *</td>
                                <td>Friday</td>
                            </tr>
                            <tr>
                                <td>Mahatma Gandhi's Birthday </td>
                                <td>October 02, 2025</td>
                                <td>Thursday</td>
                            </tr>
                            <tr>
                                <td>Dussehra (Vijayadashami)</td>
                                <td>October 02, 2025</td>
                                <td>Thursday</td>
                            </tr>
                            <tr>
                                <td> Diwali (Deepavali) </td>
                                <td>October 20, 2025</td>
                                <td>Monday</td>
                            </tr>
                            <tr>
                                <td>  Guru Nanak's Birthday  </td>
                                <td>05 November 2025</td>
                                <td>Wednesday</td>
                            </tr>
                            <tr>
                                <td> Christmas Day </td>
                                <td>December 25, 2025</td>
                                <td>Thursday</td>
                            </tr>
                        </table>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default page
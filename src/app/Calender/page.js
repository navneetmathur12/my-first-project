        "use client"
import React from 'react'
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";

const page = () => {
    return (
        <div>

            <div className='section7_main'>
                <div className='calander_container'>
                    <div className='section7_wr'>

                        <div className="p-4">
                            <h1 className="text-xl font-bold mb-4">Event Calendar</h1>
                            <FullCalendar
                                plugins={[dayGridPlugin]}
                                initialView="dayGridMonth"
                                events={[
                                    { title: "Meeting", date: "2025-08-20" },
                                    { title: "Class", date: "2025-08-22" }
                                ]}
                            />
                        </div>



                    </div>
                </div>
            </div>









        </div>
    )
}

export default page

import React from 'react'
import Link from 'next/link';
const page = () => {
    return (
        <div>

            <div className='leave_section'>
                <div className='leave_container'>
                    <div className='leave_wrapper'>


                        <div className='leave_applyset'>
                            <div>
                                <h1 className='apply_head'>Apply For Leave</h1>
                            </div>
                            <div>
                                <input type="text" placeholder='Title' className='title_set'></input>
                            </div>
                            <div className='span_Set'>
                                <span className='span_heading'>Choose Date</span>
                                <input type="date" placeholder='Start date' className='span_set1'></input>
                            </div>

                        
                            <div className='span_Set'>
                                <span className='span_heading'>From</span>
                                <input type="date" placeholder='Start date' className='span_set1'></input>
                            </div>
                            <div className='span_Set'>
                                <span className='span_heading'>To</span>
                                <input type="date" placeholder='Start date' className='span_set1'></input>
                            </div>

                            <div>
                                <textarea placeholder="Reason for Leave" className='reason_tag'></textarea>
                            </div>
                            <div className='submit_application'>
                                <Link href="/Submit" className='submit_btn'>Submit</Link>

                            </div>

                        </div>



                    </div>
                </div>
            </div>





        </div>
    )
}

export default page
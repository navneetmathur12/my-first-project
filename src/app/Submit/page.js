import React from 'react'
import Image from 'next/image';
const page = () => {
    return (
        <div>

            <div className='submit_section'>
                <div className='submit_container'>



                    {/* <div>
                        <Image
                            src="/image/white.png"
                            alt=""
                            width={360}
                            height={100}
                            className=''
                        />
                    </div> */}

                    <div>

                    </div>

                    <div className="submit_wrapper">
                        <div className="submit_box">
                            <div className="submit_icon">&#10003;</div> {/* ✅ Check mark icon */}
                            <h1 className="submit_heading">Leave Application Submitted Successfully</h1>
                            <p className="submit_text">Thank you! Your leave request has been recorded.</p>
                            <p className="submit_text">Enjoy Your Leave!  We hope you have a great time off.</p>
                            <button className="submit_btn">Go to Dashboard</button>
                        </div>
                    </div>

                </div>
            </div>




        </div>
    )
}

export default page
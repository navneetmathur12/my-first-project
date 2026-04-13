import React from 'react'
import Image from "next/image";

const page = () => {
    return (
        <div>

            <div className='section8_main'>
                <div className='profile_container'>
                    <div className='section8_wr'>

                            <div className='profile_section'>
                                <div>
                                    <Image
                                        src="/image/pro.jpg"
                                        alt=""
                                        width={200}
                                        height={150}
                                        className='pro_Set'
                                    />
                                </div>
                                <div>
                                    <h1 className='director_set'>Director</h1>
                                    <p className='para_4'>Rohit Mali</p>
                                </div>
                            </div>
                            <div className='profile_down'>
                                <div className='pro_button1'>
                                    <p className='para_3'>Email</p>
                                    <a href='#'>Ves@gmail.com</a>
                                </div>
                                <div className='pro_button1'>
                                    <p className='para_3'>Date Of Birth</p>
                                    <p className='para_3'>14 Jun 1994</p>
                                </div>
                                <div className='pro_button1'>
                                    <p className='para_3'>Address</p>
                                    <p className='para_3'>Bhosle Colony,near saraswati school dewas</p>
                                </div>
                                <div className='pro_button1'>
                                    <p className='para_3'>Registration Date</p>
                                    <p className='para_3'>22 august 2024</p>
                                </div>
                                <div className='pro_button1'>
                                    <p className='para_3'>Phone number</p>
                                    <a href='#'>1234567890</a>
                                </div>

                            </div>


                    </div>
                </div>
            </div>


        </div>
    )
}

export default page

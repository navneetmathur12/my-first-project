import React from 'react'
import { FaHtml5 } from "react-icons/fa";
import { RiReactjsLine } from "react-icons/ri";
import { FaJava } from "react-icons/fa6";
import { RiSeoLine } from "react-icons/ri";
import { GiArtificialHive } from "react-icons/gi";
import { TbBrandNextjs } from "react-icons/tb";

const page = () => {
    return (
        <div>

            <div className='section5_main'>
                <div className='class_container'>
                    <div className='section5_wr'>

                        <div>
                            <h1 className='heading_7'>Classrooms</h1>
                        </div>
                        <div className='class_page'>
                            <div className='class_pagedown1'>
                                <div>
                                    <FaHtml5  className='html_set'/>
                                </div>
                                <h1 className='heading_6'>Html Classrooms</h1>
                                <div>
                                    <h1 className='para_5'>Contains 36 Students</h1>
                                </div>
                            </div>
                            <div className='class_pagedown1'>
                                <div>
                                    <RiReactjsLine  className='html_set'/>
                                </div>
                                <h1 className='heading_6'>React Js Classrooms</h1>
                                <div>
                                    <h1 className='para_5'>Contains 40 Students</h1>
                                </div>
                            </div>
                            <div className='class_pagedown1'>
                                <div>
                                    <FaJava className='html_set'/>
                                </div>
                                <h1 className='heading_6'>Java Script Classrooms</h1>
                                <div>
                                    <h1 className='para_5'>Contains 35 Students</h1>
                                </div>
                            </div>
                            <div className='class_pagedown1'>
                                <div>
                                    <RiSeoLine className='html_set'/>
                                </div>
                                <h1 className='heading_6'>Seo Site Classrooms</h1>
                                <div>
                                    <h1 className='para_5'>Contains 25 Students</h1>
                                </div>
                            </div>
                            <div className='class_pagedown1'>
                                <div>
                                    <GiArtificialHive className='html_set'/>
                                </div>
                                <h1 className='heading_6'>Ai Classrooms</h1>
                                <div>
                                    <h1 className='para_5'>Contains 10 Students</h1>
                                </div>
                            </div>
                            <div className='class_pagedown1'>
                                <div>
                                    <TbBrandNextjs className='html_set' />
                                </div>
                                <h1 className='heading_6'>Next Js Classrooms</h1>
                                <div>
                                    <h1 className='para_5'>Contains 15 Students</h1>
                                </div>
                            </div>

                        </div>
                        <div className='button_1'>
                            <a href="#">+ Add new Classroom</a>
                        </div>

                    </div>
                </div>
            </div>










        </div>
    )
}

export default page

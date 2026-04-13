"use client"
import React from 'react'
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation } from 'swiper/modules';
import { RiPagesLine } from "react-icons/ri";
import { TbClockHour10 } from "react-icons/tb";

const page = () => {
    return (
        <div>
            <div className='course_section'>
                <div className='course_container'>
                    <div className='course_wrapper'>



                        <div className='course_flxbtn'>
                            <div>
                                <h1 className='course_heading'>Explore All Our Course</h1>
                            </div>
                            <div className='new_course btn'>
                                <a href="#">Add New Course</a>
                            </div>

                        </div>
                        <Swiper
                            pagination={{
                                type: 'fraction',
                            }}
                            navigation={true}
                            modules={[Pagination, Navigation]}
                            className="mySwiper"
                        >


                            <SwiperSlide>
                                <div className='img_set1'>
                                    <Image
                                        src="/image/html1.jpg"
                                        alt=""
                                        width={250}
                                        height={200}
                                        className='html_img'
                                    />
                                    <div className='web_flex'>
                                        <div>
                                            <p>Web development</p>
                                        </div>
                                        <div className='hourse_flx'>
                                            <RiPagesLine /> <p>20</p>
                                            <TbClockHour10 /> <p>40HR</p>
                                        </div>

                                    </div>
                                    {/* <h1 className='next js_head'>Areas of Learning Next Js</h1> */}
                                    <div className='nextjs_img'>

                                        <Image
                                            src="/image/grl1.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />


                                        <Image
                                            src="/image/grl2.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />


                                        <Image
                                            src="/image/boy.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />
                                        <div>
                                            <p>200+</p>
                                        </div>


                                    </div>
                                    <div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Student</h1>
                                            <p className='stu_para'>25</p>
                                        </div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Teachers</h1>
                                            <p className='stu_para'>15</p>
                                        </div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Duration</h1>
                                            <p className='stu_para'>1/1/2025-1/1/2026</p>
                                        </div>
                                    </div>
                                    <div className='purch_btn'>
                                        <a href="#">Purchase Course</a>
                                    </div>

                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='img_set1'>
                                    <Image
                                        src="/image/html2.jpg"
                                        alt=""
                                        width={250}
                                        height={200}
                                        className='html_img'
                                    />
                                    <div className='web_flex'>
                                        <div>
                                            <p>Web development</p>
                                        </div>
                                        <div className='hourse_flx'>
                                            <RiPagesLine /><p>20</p>
                                            <TbClockHour10 />   <p>40HR</p>
                                        </div>

                                    </div>
                                    {/* <h1 className='next js_head'>Areas of Learning Next Js</h1> */}
                                    <div className='nextjs_img'>

                                        <Image
                                            src="/image/grl1.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />


                                        <Image
                                            src="/image/grl2.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />


                                        <Image
                                            src="/image/boy.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />
                                        <div>
                                            <p>200+</p>
                                        </div>


                                    </div>
                                    <div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Student</h1>
                                            <p className='stu_para'>25</p>
                                        </div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Teachers</h1>
                                            <p className='stu_para'>15</p>
                                        </div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Duration</h1>
                                            <p className='stu_para'>1/1/2025-1/1/2026</p>
                                        </div>

                                    </div>
                                    <div className='purch_btn'>
                                        <a href="#">Purchase Course</a>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='img_set1'>
                                    <Image
                                        src="/image/html3.jpg"
                                        alt=""
                                        width={250}
                                        height={200}
                                        className='html_img'
                                    />
                                    <div className='web_flex'>
                                        <div>
                                            <p>Web development</p>
                                        </div>
                                        <div className='hourse_flx'>
                                            <RiPagesLine /><p>20</p>
                                            <TbClockHour10 /><p>40HR</p>
                                        </div>

                                    </div>
                                    {/* <h1 className='next js_head'>Areas of Learning Next Js</h1> */}
                                    <div className='nextjs_img'>

                                        <Image
                                            src="/image/grl1.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />


                                        <Image
                                            src="/image/grl2.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />


                                        <Image
                                            src="/image/boy.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />
                                        <div>
                                            <p>200+</p>
                                        </div>


                                    </div>
                                    <div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Student</h1>
                                            <p className='stu_para'>25</p>
                                        </div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Teachers</h1>
                                            <p className='stu_para'>15</p>
                                        </div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Duration</h1>
                                            <p className='stu_para'>1/1/2025-1/1/2026</p>
                                        </div>
                                    </div>
                                    <div className='purch_btn'>
                                        <a href="#">Purchase Course</a>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='img_set1'>
                                    <Image
                                        src="/image/react1.jpg"
                                        alt=""
                                        width={250}
                                        height={200}
                                        className='html_img'
                                    />
                                    <div className='web_flex'>
                                        <div>
                                            <p>Web development</p>
                                        </div>
                                        <div className='hourse_flx'>
                                            <RiPagesLine /><p>20</p>
                                            <TbClockHour10 /> <p>40HR</p>
                                        </div>

                                    </div>
                                    {/* <h1 className='next js_head'>Areas of Learning Next Js</h1> */}
                                    <div className='nextjs_img'>

                                        <Image
                                            src="/image/grl1.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />


                                        <Image
                                            src="/image/grl2.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />


                                        <Image
                                            src="/image/boy.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />
                                        <div>
                                            <p>200+</p>
                                        </div>


                                    </div>
                                    <div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Student</h1>
                                            <p className='stu_para'>25</p>
                                        </div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Teachers</h1>
                                            <p className='stu_para'>15</p>
                                        </div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Duration</h1>
                                            <p className='stu_para'>1/1/2025-1/1/2026</p>
                                        </div>
                                    </div>
                                    <div className='purch_btn'>
                                        <a href="#">Purchase Course</a>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='img_set1'>
                                    <Image
                                        src="/image/react2.jpg"
                                        alt=""
                                        width={250}
                                        height={200}
                                        className='html_img'
                                    />
                                    <div className='web_flex'>
                                        <div>
                                            <p>Web development</p>
                                        </div>
                                        <div className='hourse_flx'>
                                            <RiPagesLine /><p>20</p>
                                            <TbClockHour10 />   <p>40HR</p>
                                        </div>

                                    </div>
                                    {/* <h1 className='next js_head'>Areas of Learning Next Js</h1> */}
                                    <div className='nextjs_img'>

                                        <Image
                                            src="/image/grl1.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />


                                        <Image
                                            src="/image/grl2.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />


                                        <Image
                                            src="/image/boy.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />
                                        <div>
                                            <p>200+</p>
                                        </div>


                                    </div>
                                    <div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Student</h1>
                                            <p className='stu_para'>25</p>
                                        </div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Teachers</h1>
                                            <p className='stu_para'>15</p>
                                        </div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Duration</h1>
                                            <p className='stu_para'>1/1/2025-1/1/2026</p>
                                        </div>
                                    </div>
                                    <div className='purch_btn'>
                                        <a href="#">Purchase Course</a>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='img_set1'>
                                    <Image
                                        src="/image/react3.jpg"
                                        alt=""
                                        width={250}
                                        height={200}
                                        className='html_img'
                                    />
                                    <div className='web_flex'>
                                        <div>
                                            <p>Web development</p>
                                        </div>
                                        <div className='hourse_flx'>
                                            <RiPagesLine /><p>20</p>
                                            <TbClockHour10 /><p>40HR</p>
                                        </div>

                                    </div>
                                    {/* <h1 className='next js_head'>Areas of Learning Next Js</h1> */}
                                    <div className='nextjs_img'>

                                        <Image
                                            src="/image/grl1.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />


                                        <Image
                                            src="/image/grl2.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />


                                        <Image
                                            src="/image/boy.png"
                                            alt=""
                                            width={50}
                                            height={30}
                                            className='boy_img_set'
                                        />
                                        <div>
                                            <p>200+</p>
                                        </div>


                                    </div>
                                    <div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Student</h1>
                                            <p className='stu_para'>25</p>
                                        </div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Teachers</h1>
                                            <p className='stu_para'>15</p>
                                        </div>
                                        <div className='flx_btn1'>
                                            <h1 className='stu_head'>Duration</h1>
                                            <p className='stu_para'>1/1/2025-1/1/2026</p>
                                        </div>
                                    </div>
                                    <div className='purch_btn'>
                                        <a href="#">Purchase Course</a>
                                    </div>
                                </div>
                            </SwiperSlide>
                            {/* <SwiperSlide>Slide 7</SwiperSlide>
                            <SwiperSlide>Slide 8</SwiperSlide>
                            <SwiperSlide>Slide 9</SwiperSlide> */}


                        </Swiper>


                    </div>
                </div>
            </div>






            <div className='html_imgs'>
                {/* <div className='img_set1'>
                    <Image
                        src="/image/html1.jpg"
                        alt=""
                        width={250}
                        height={200}
                        className='html_img'
                    />
                    <h1 className='next js_head'>Areas of Learning Next Js</h1>
                    <div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Student</h1>
                            <p className='stu_para'>25</p>
                        </div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Teachers</h1>
                            <p className='stu_para'>15</p>
                        </div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Duration</h1>
                            <p className='stu_para'>1/1/2025-1/1/2026</p>
                        </div>
                    </div>
                </div> */}
                {/* <div className='img_set1'>
                    <Image
                        src="/image/html2.jpg"
                        alt=""
                        width={250}
                        height={200}
                        className='html_img'
                    />
                    <h1 className='next js_head'>Areas of Learning Next Js</h1>
                    <div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Student</h1>
                            <p className='stu_para'>25</p>
                        </div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Teachers</h1>
                            <p className='stu_para'>15</p>
                        </div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Duration</h1>
                            <p className='stu_para'>1/1/2025-1/1/2026</p>
                        </div>
                    </div>
                </div> */}
                {/* <div className='img_set1'>
                    <Image
                        src="/image/html3.jpg"
                        alt=""
                        width={250}
                        height={200}
                        className='html_img'
                    />
                    <h1 className='next js_head'>Areas of Learning Next Js</h1>
                    <div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Student</h1>
                            <p className='stu_para'>25</p>
                        </div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Teachers</h1>
                            <p className='stu_para'>15</p>
                        </div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Duration</h1>
                            <p className='stu_para'>1/1/2025-1/1/2026</p>
                        </div>
                    </div>
                </div> */}
                {/* <div className='img_set1'>
                    <Image
                        src="/image/react1.jpg"
                        alt=""
                        width={250}
                        height={200}
                        className='html_img'
                    />
                    <h1 className='next js_head'>Areas of Learning Next Js</h1>
                    <div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Student</h1>
                            <p className='stu_para'>25</p>
                        </div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Teachers</h1>
                            <p className='stu_para'>15</p>
                        </div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Duration</h1>
                            <p className='stu_para'>1/1/2025-1/1/2026</p>
                        </div>
                    </div>
                </div> */}
                {/* <div className='img_set1'>
                    <Image
                        src="/image/react2.jpg"
                        alt=""
                        width={250}
                        height={200}
                        className='html_img'
                    />
                    <h1 className='next js_head'>Areas of Learning Next Js</h1>
                    <div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Student</h1>
                            <p className='stu_para'>25</p>
                        </div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Teachers</h1>
                            <p className='stu_para'>15</p>
                        </div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Duration</h1>
                            <p className='stu_para'>1/1/2025-1/1/2026</p>
                        </div>
                    </div>
                </div> */}
                {/* <div className='img_set1'>
                    <Image
                        src="/image/react3.jpg"
                        alt=""
                        width={250}
                        height={200}
                        className='html_img'
                    />
                    <h1 className='next js_head'>Areas of Learning Next Js</h1>
                    <div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Student</h1>
                            <p className='stu_para'>25</p>
                        </div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Teachers</h1>
                            <p className='stu_para'>15</p>
                        </div>
                        <div className='flx_btn1'>
                            <h1 className='stu_head'>Duration</h1>
                            <p className='stu_para'>1/1/2025-1/1/2026</p>
                        </div>
                    </div>
                </div> */}

            </div>


        </div>








    )
}

export default page
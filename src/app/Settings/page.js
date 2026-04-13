import React from 'react'
import Image from 'next/image';
import { MdDelete } from "react-icons/md";
import Link from 'next/link';



const page = () => {
    return (
        <div>

            <div className='setting_section'>
                <div className='setting_container'>
                    <div className='setting_wr' >

                        <div>
                            <h1 className='heading_seting'>Settings</h1>
                            <p className='para_setting'>manage your accout setting and preferness</p>
                        </div>
                        <ul className='ul_itme'>
                            <Link href="/Account" className=''>Account</Link>
                            <Link href="/Notifications" className=''>Notifications</Link>
                            <Link href="/Sharing" className=''>Sharing</Link>
                            <Link href="/Update schedule" className=''>Update schedule</Link>
                            <Link href="/Billing" className=''>Billing</Link>
                            <Link href="/Questions" className=''>Questions</Link>

                        </ul>
                        <div className='name_section'>
                            <div>
                                <h1 className='profile_heading'>Profile</h1>
                                <p className='para_account'> Set your account details</p>
                                <Image
                                    src="/image/name.jpg"
                                    alt=""
                                    width={200}
                                    height={150}
                                    className='name_profile1'
                                />
                                <div className='photo_edit'>
                                    <a href="#" className='edit_heading'>Edit Photo</a>
                                    <MdDelete className='delet_tag' />
                                </div>
                            </div>
                            <div className='name_groupset'>
                                <div class="input_group">
                                    <label htmlFor="name">Name</label>
                                    <input type="text" id="name" placeholder="Enter your name" class="name_tag"></input>
                                </div>

                                <div class="input_group">
                                    <label htmlFor="surname">Surname</label>
                                    <input type="text" id="surname" placeholder="Enter your surname" class="name_tag"></input>
                                </div>
                                <div class="input_group">
                                    <label for="Email">Email</label>
                                    <input type="text" id="Email" placeholder="Enter your Email" class="name_tag"></input>
                                </div>
                            </div>


                        </div>

                        <div className='timezone_set'>
                            <div>
                                <h1 className='timezone_heading'>Timezone & preferences</h1>
                                <p className='para_time'>Let us know the time zone and format</p>
                            </div>

                            <div className='name_groupset'>

                                <div className="input_group">
                                    <label htmlFor="City">City</label>
                                    <input
                                        type="text"
                                        id="City"
                                        placeholder="Enter your City"
                                        className="name_tag"
                                        list="cityOptions"
                                    />

                                    <datalist id="cityOptions">
                                        <option value="Harda" />
                                        <option value="indore" />
                                        <option value="Dewas" />
                                        <option value="Ujjain" />
                                        <option value="Khandawa" />
                                        <option value="Chindwara" />
                                        <option value="Rewa" />
                                        <option value="Bhind" />
                                        <option value="Tikamghar" />
                                        <option value="Singrolli" />
                                        <option value="Aajyghar" />
                                        <option value="" />
                                        <option value="seopur" />
                                        <option value="Sagar" />
                                        <option value="Mandsuar" />
                                        <option value="Nagda" />
                                        <option value="jabalpur" />
                                        <option value="Satna" />
                                        <option value="Bhopal" />
                                        <option value="Vidisha" />
                                        <option value="Agar malva" />
                                        <option value="Katni" />
                                        <option value="Hosngabad" />
                                        <option value="Murena" />
                                        <option value="Shivpuri" />
                                        <option value="Guna" />
                                    </datalist>
                                </div>


                                <div className="input_group">
                                    <label htmlFor="Timezone">Timezone</label>
                                    <input
                                        type="text"
                                        id="Timezone"
                                        placeholder="UTC/GMT-4 hours"
                                        className="name_tag"
                                    />
                                </div>


                                <div className="input_group">
                                    <label htmlFor="DateFormat">Date & Time format</label>
                                    <input
                                        type="text"
                                        id="DateFormat"
                                        placeholder="dd/mm/yyyy"
                                        className="name_tag"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className='aboutwork_section'>
                            <div className='workinner_btn'>
                                <h1 className='work_heading'>Your work</h1>
                                <p className='info_para'>Add info about your position</p>
                            </div>

                            <div className='name_groupset'>
                                <div class="input_group">
                                    <label for="Fuction">Funtion</label>
                                    <input type="text" id="Function" placeholder="Design" class="name_tag"></input>
                                </div>

                                <div class="input_group">
                                    <label for="Job title">Job title</label>
                                    <input type="text" id="Job title" placeholder="Full stack development" class="name_tag"></input>
                                </div>
                                <div class="input_group">
                                    <label for="Responsibilites">Responsibilites</label>
                                    <input type="text" id="Responsibilites" placeholder="design" class="name_tag"></input>
                                </div>
                            </div>

                        </div>
                        <div className='aboutwork_section'>
                            <div className='workinner_btn'>
                                <h1 className='work_heading'>Motivattion & performance set up</h1>
                                <p className='info_para'>Calibrate your desired activity levels</p>
                            </div>

                            <div className='name_groupset'>
                                <div class="input_group">
                                    <label for="Fuction">Activity</label>
                                    <input type="text" id="Activity" placeholder="3110" class="name_tag"></input>
                                </div>

                                <div class="input_group">
                                    <label for="Job title">Function</label>
                                    <input type="text" id="Function" placeholder="Every year" class="name_tag"></input>
                                </div>
                                <div class="input_group">
                                    <label for="Responsibilites">Games</label>
                                    <input type="text" id="Games" placeholder="Cricket" class="name_tag"></input>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>





        </div>
    )
}

export default page
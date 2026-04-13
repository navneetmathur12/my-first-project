import React from 'react'
import Image from 'next/image';

const page = () => {
    return (
        <div>

            <div className='new_studformsection'>
                <div className='new_studform_container'>
                    <div className='new_studform_wrapper'>


                        <div className='new_student_form_flex' >
                            <h1 className='new_student_form_heading'>Add  New Student</h1>
                            {/* <div className='upload_errowflx'>
                                <h1 className='upload_heading'>Upload Photo</h1>
                                <p className='errow_para'>👉🏻</p>
                            </div> */}
                            <div className='upload_student_photo'>

                                <form>
                                    <label htmlFor="photo" className='upload_img-tag'></label>
                                    <input
                                        type="file"
                                        id="photo"
                                        name="photo"
                                        accept="image/*"
                                    />

                                </form>
                            </div>
                        </div>
                        <div >




                        </div>
                        <div className='input_tagset'>

                            <div className='leave_rightside'>
                                <div className="htmlfor_set">
                                    <label htmlFor="name">Name</label>
                                    <input type="text" placeholder="Enter The Name" className='Name_mobileno_set'></input>
                                </div>
                                <div className="htmlfor_set">
                                    <label htmlFor="name">Enter Mobile Number</label>
                                    <input type="text" placeholder="Enter Number" className='Name_mobileno_set'></input>
                                </div>
                                <div className="htmlfor_set">
                                    <label htmlFor="name">Enter WhatsApp No </label>
                                    <input type="text" minLength={10} maxLength={10} id='WhatsApp' placeholder="Enter WhatsApp Number" pattern='[0-9]{10}' className='name_tagset'></input>
                                </div>
                                <div className="htmlfor_set">
                                    <label htmlFor="name">Father Name</label>
                                    <input type="text" placeholder="Enter Father Name" className='name_tagset'></input>
                                </div>
                                <div className="htmlfor_set">
                                    <label htmlFor="name">Email</label>
                                    <input type="text" placeholder="Enter Email" className='name_tagset'></input>
                                </div>
                                <div className='id_no.set'>
                                    <h1 className='stude_set'>Gender</h1>
                                    <label>
                                        <input type="radio" name="gender" value="Male" className='' />
                                        Male
                                    </label>
                                    <label>
                                        <input type="radio" name="gender" value="Female" className='' />
                                        Female
                                    </label>
                                    <label>
                                        <input type="radio" name="gender" value="Other" />
                                        Other
                                    </label>

                                </div>



                            </div>
                            <div className='leave_leftside'>

                                <div className='span_Set'>
                                    <span className='span_heading'>Date Of join</span>
                                    <input type="date" placeholder='Start date' className='form_fillset'></input>
                                </div>
                                <div className="htmlfor_set">
                                    <label htmlFor="name"> Emergency Number</label>
                                    <input type="text" placeholder="Enter Number" className='name_tagset'></input>
                                </div>
                                <div className='span_Set'>
                                    <span className='span_heading'>DOB</span>
                                    <input type="date" placeholder='Start date' className='form_fillset'></input>
                                </div>

                                <div className="htmlfor_set">
                                    <label htmlFor="name">Enter Address</label>
                                    <input type="text" placeholder="Enter Address" className='name_tagset'></input>
                                </div>
                                <div className="htmlfor_set">
                                    <label htmlFor="name">Enter Your City</label>
                                    <input type="text" id='city' name='city' placeholder="Enter City" className='name_tagset1' list='cities'></input>
                                    <datalist id="cities">
                                        <option value="Indore" />
                                        <option value="Bhopal" />
                                        <option value="Dewas" />
                                        <option value="Ujjain" />
                                        <option value="Sehore" />
                                        <option value="Aasta" />
                                        <option value="Vidisha" />
                                        <option value="Panna" />
                                        <option value="Tikamghar" />
                                        <option value="Nagda" />
                                        <option value="Aashok Nagar" />
                                        <option value="Chanderi" />
                                        <option value="Jabalpur" />
                                        <option value="Gwalior" />
                                        <option value="Chindwara" />
                                        <option value="Mahu" />
                                        <option value="Jhabua" />
                                        <option value="Khrgon" />
                                        <option value="Burhanpur" />




                                    </datalist>
                                </div>


                            </div>

                        </div>
                        <div className='submit_button_div'>
                            <button className='submit_button'>Submit</button>
                        </div>




                    </div>
                </div>
            </div>




        </div>
    )
}

export default page
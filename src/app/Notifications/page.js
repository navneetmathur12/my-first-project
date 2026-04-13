import React from 'react'
import { FaFilter } from "react-icons/fa6";
import { VscTypeHierarchySub } from "react-icons/vsc";
import { DiGoogleAnalytics } from "react-icons/di";
import { FaSearch } from "react-icons/fa";


const page = () => {
    return (
        <div>

            <div className='notification_section'>
                <div className='notification_container'>
                    <div className='notification_sectionwr'>



                        <div className='notifi_topsec'>
                            <div>
                                <h1 className='noti_head01'>Notifications</h1>
                                <p className='noti_para'>Stay update with your latest activities and message</p>
                            </div>
                            <div className='link_section'>
                                <div>
                                    <a href="#">Mark all as read</a>
                                </div>
                                <div>
                                    <a href="#">Settings</a>
                                </div>


                            </div>

                        </div>
                        <div className='search_notifi'>
                            <div>
                                <input type="text" placeholder='search' className='noti_search'></input><FaSearch className='search_icon' />
                            </div>

                            <div className='icon_notifi'>
                                <div>

                                    <a href="#" >Filter  <FaFilter /></a>
                                </div>
                                <div>

                                    <a href="#">Type  <VscTypeHierarchySub /></a>
                                </div>
                                <div>

                                    <a href="#">Analytics <DiGoogleAnalytics /></a>
                                </div>
                            </div>

                        </div>
                        <div className='notifi_coloum'>
                            <div>
                                <h1 className='noti_head'>Notifications</h1>
                            </div>
                            <div className='notifi_colum1'>
                                <h1 className='noti_head'>Type</h1>
                                <h1 className='noti_head'>Time</h1>
                                <h1 className='noti_head1'>Status</h1>
                            </div>
                        </div>
                        <div className='msg_seen'>
                            <div>

                                <h1 className='new_tick'>New ticked assigned</h1>

                                <p className='new_tick'>you have been assigned to ticket#1234- website redsign</p>

                            </div>

                            <div className='msg_seen1'>
                                <p className='tick_para'>Ticket</p>
                                <p className='tick_para'>1 houre ago</p>
                                <p className='tick_para1'>Unread</p>
                            </div>

                        </div>
                        <div className='msg_seen'>
                            <div>
                                <h1 className='new_tick'>New message</h1>
                                <p className='new_tick'>Sara john sent you a message in the website redsign project</p>
                            </div>

                            <div className='msg_seen1'>
                                <p className='tick_para'>message</p>
                                <p className='tick_para'>1 day ago</p>
                                <p className='tick_para1'>Unread</p>
                            </div>

                        </div>
                        <div className='msg_seen'>
                            <div>
                                <h1 className='new_tick'>Team update</h1>
                                <p className='new_tick'>New team member john smith has joined the project</p>
                            </div>

                            <div className='msg_seen1'>
                                <p className='tick_para'>Team</p>
                                <p className='tick_para'>3 day ago</p>
                                <p className='tick_para11'>read</p>
                            </div>

                        </div>
                        <div className='msg_seen'>
                            <div>
                                <h1 className='new_tick'>Ticket status update</h1>
                                <p className='new_tick'>Ticket #1234- bug fix has been marked as completed</p>
                            </div>

                            <div className='msg_seen1'>
                                <p className='tick_para'>Ticket</p>
                                <p className='tick_para'>5 houre ago</p>
                                <p className='tick_para11'>read</p>
                            </div>

                        </div>
                        <div className='msg_seen'>
                            <div>
                                <h1 className='new_tick'>New message</h1>
                                <p className='new_tick'>Michael brown mentioned you in a comment on ticket #1234</p>
                            </div>

                            <div className='msg_seen1'>
                                <p className='tick_para'>message</p>
                                <p className='tick_para'>5 day ago</p>
                                <p className='tick_para11'>read</p>
                            </div>

                        </div>
                        <div className='msg_seen'>
                            <div>
                                <h1 className='new_tick'>Team update</h1>
                                <p className='new_tick'>Project deadline has been updated to june 15.2025</p>
                            </div>

                            <div className='msg_seen1'>
                                <p className='tick_para'>Ticket</p>
                                <p className='tick_para'>5 houre ago</p>
                                <p className='tick_para11'>read</p>
                            </div>

                        </div>
                        <div className='msg_seen'>
                            <div>
                                <h1 className='new_tick'>New ticket create</h1>
                                <p className='new_tick'>A new ticket has been created:#1234-API integration</p>
                            </div>

                            <div className='msg_seen1'>
                                <p className='tick_para'>Ticket</p>
                                <p className='tick_para'>1 day ago</p>
                                <p className='tick_para11'>read</p>
                            </div>

                        </div>
                        <div className='msg_seen'>
                            <div>
                                <h1 className='new_tick'>New message</h1>
                                <p className='new_tick'>Emaily davis shared a document in the website redsign project</p>
                            </div>

                            <div className='msg_seen1'>
                                <p className='tick_para'>message</p>
                                <p className='tick_para'>2 day ago</p>
                                <p className='tick_para11'>read</p>
                            </div>

                        </div>



                    </div>
                </div>
            </div>






        </div>
    )
}

export default page
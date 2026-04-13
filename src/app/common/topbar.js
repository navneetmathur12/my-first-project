"use client";

import React, { useState } from 'react';
import { Button, Modal } from 'antd';
import { FaBell } from "react-icons/fa";
import { IoIosSearch, IoIosSettings } from "react-icons/io";
import { MdModeNight, MdOutlineMail } from "react-icons/md";
import Image from 'next/image';

const Topbar = () => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const showModal = () => {
    setOpen(true);
  };

  const handleOk = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOpen(false);
    }, 3000);
  };

  const handleCancel = () => {
    setOpen(false);
  };

  return (
    <div className='section_topbar'>
      <div className='topbar_section'>
        <div className='topbar_main'>
          <a href="#"><input type='text' placeholder='search' className='input_itm'/><IoIosSearch className='input_tag' /></a>
         
        </div>
        <div className='topbar_main'>
          <div className='top_iconset'>
           
            <MdOutlineMail className='night_mode' />
            <IoIosSettings className='night_mode' />
            
            <div className="profile-wrapper">
              <Image
                src="/image/pro.png"
                alt="Profile"
                width={25}
                height={25}
                className='inter_set'
              />
              <div className="profile-tooltip">
                <p className='user_name'>User</p>
                <p onClick={showModal} className='user_logout'>Logout</p>

              </div>
            </div>
          </div>


          <Modal
            open={open}
            title="Title"
            onOk={handleOk}
            onCancel={handleCancel}

          >



          </Modal>
        </div>

      </div>
    </div>

  );
};

export default Topbar;

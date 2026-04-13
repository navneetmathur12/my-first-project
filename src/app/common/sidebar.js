"use client";
import { useState } from "react";
import { Menu } from 'antd';
import Image from 'next/image';
import Link from 'next/link';
import { FaHome } from "react-icons/fa";
import { MdTimeToLeave } from "react-icons/md";
import { CiLogout } from "react-icons/ci";

import { MdCoPresent } from "react-icons/md";
import { PiStudent } from "react-icons/pi";
import { MdHolidayVillage } from "react-icons/md";
import { SiCoursera } from "react-icons/si";
import { GrUserManager } from "react-icons/gr";

const items = [
  {
    key: '1',
    icon: <FaHome />,
    label: 'Dashboard',
    children: [
      {
        key: '11',
        icon: <MdCoPresent />,
        label: <Link href="Attendance">Attandence</Link>,

      },
      {
        key: '12',
        icon: <MdTimeToLeave />,
        label: <Link href="Leaves">Leaves</Link>,

      },
    ],
  },
  {
    key: '2',
    icon: <GrUserManager />,
    label: 'Manager',
    children: [
      {
        key: '21',
        icon: <span className="icon-wrapper"><PiStudent /></span>,
        label: <Link href="Students">Students</Link>
      },
      {
        key: '22',
        icon: <MdCoPresent />,
        label: <Link href="Attandence">Attandence</Link>
      },
      {
        key: '23',
        icon: <MdTimeToLeave />,
        label: <Link href="Leaves">Leaves</Link>
      },
      {
        key: '24',
        icon: <MdHolidayVillage />,
        label: <Link href="Holiday">Holiday</Link>
      },
    ],
  },

]

const getLevelKeys = items1 => {
  const key = {};
  const func = (items2, level = 1) => {
    items2.forEach(item => {
      if (item.key) {
        key[item.key] = level;
      }
      if (item.children) {
        func(item.children, level + 1);
      }
    });
  };
  func(items1);
  return key;
};
const levelKeys = getLevelKeys(items);
const App = () => {
  const [stateOpenKeys, setStateOpenKeys] = useState(['2', '23']);
  const onOpenChange = openKeys => {
    const currentOpenKey = openKeys.find(key => stateOpenKeys.indexOf(key) === -1);
    // open
    if (currentOpenKey !== undefined) {
      const repeatIndex = openKeys
        .filter(key => key !== currentOpenKey)
        .findIndex(key => levelKeys[key] === levelKeys[currentOpenKey]);
      setStateOpenKeys(
        openKeys
          // remove repeat key
          .filter((_, index) => index !== repeatIndex)
          // remove current level all child
          .filter(key => levelKeys[key] <= levelKeys[currentOpenKey]),
      );
    } else {
      // close
      setStateOpenKeys(openKeys);
    }
  };
  return (
    <div className='section1_main'>
      <div className='container'>
        <div className='section1_wr'>
          <div className='styles_menu'>
            <div className='items_01'></div>

            <div>
              <div>

                <Image
                  src="/image/black-logo.png"
                  alt=""
                  width={230}
                  height={150}
                  className='logo_set'
                />

              </div>

            </div>
            <Menu
              mode="inline"
              defaultSelectedKeys={['231']}
              openKeys={stateOpenKeys}
              onOpenChange={onOpenChange}
              style={{ width: 256, backgroundColor: "#3a4664", color: "white" }}
              items={items}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;







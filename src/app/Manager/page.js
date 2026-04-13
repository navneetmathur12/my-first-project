import React from 'react'
import Image from 'next/image';




const page = () => {
  return (
    <div>

      <div className='manager-page'>
        <div className='manager-container'>
          <div className='manager_wrapper'>


            <div className='manager-image'>
              <h1 className='manager-title'>Manager Page</h1>
              <p className='manager-description'>Welcome to the manager page. Here you can manage all aspects of the application.</p>
            </div>

            <div className='manager-profileset'>

              <div>
                <Image
                  src="/image/manager.png"
                  alt=""
                  width={250}
                  height={250}
                  className=''
                />
              </div>
              <div>
                <h1>Rohit Sir</h1>
                <ul>
                  <li>Role: Manager</li>
                  <li>Email: rohit@example.com</li>
                  <li>Phone: (123) 456-7890</li>
                  <li>Location: Bhosle Colony, Dewas</li>
                  <li>Department: IT</li>
                </ul>
              </div>


            </div>

            <div className='managerleft_side'>
              <div className='manager-box1'>
                <div>
                  <h2 className='manager-title'>Manager Dashboard</h2>
                  <p className='manager-subdescription'>Overview of key metrics and activities</p>
                </div>
                <div className='dot-box'>
                  <h1>:</h1>
                  <p className='export_sbtitle'>export</p>
                </div>
              </div>
              <div>
                <h1 className='manager-name'>Name: Rohit Sir</h1>
                <h1 className='manager-name'>Location: Bhosle Colony, Dewas</h1>
                <h1 className='manager-name'>Department: IT</h1>
                <h1 className='manager-name'>Email: rohit@example.com</h1>
                <h1 className='manager-name'>Phone: (123) 456-7890</h1>
                <h1 className='manager-name'>Website: www.rohitsir.com</h1>
              </div>


            </div>
          

          </div>

        </div>
      </div>
    </div>




  )
}

export default page
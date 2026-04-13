import React from 'react'
import Link from 'next/link';

const page = () => {
  return (
    <div>

      <div className='Newholiday_section'>
        <div className='Newholiday_container'>

          <div className='Newholiday_flex'>
            <h1 className='holiday_head'> Holiday List.....</h1>
            <div className='items_01'>

              <Link href="/Add" className='holiday_link'>Add New Holiday</Link>

            </div>

          </div>
          <div className="holiday_table_wrapper">
            <table className='holidays_table'>
              <tr>
                <th>SR N0..</th>
                <th>Title</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>

              </tr>
              <tr>
                <td>01</td>
                <td>New Year</td>
                <td>2025-01-01</td>
                <td>Active</td>
                <td>
                  <a href="#" className='holiday_edit'>Edit | Delete</a>
                </td>
              </tr>
              <tr>
                <td>02</td>
                <td>Sankranti</td>
                <td>2025-01-16</td>
                <td>Active</td>
                <td>
                  <a href="#" className='holiday_edit'>Edit | Delete</a>
                </td>
              </tr>
              <tr>
                <td>03</td>
                <td>Holi</td>
                <td>2025-03-15</td>
                <td>Active</td>
                <td>
                  <a href="#" className='holiday_edit'>Edit | Delete</a>
                </td>
              </tr>
              <tr>
                <td>03</td>
                <td>Good Friday</td>
                <td>2025-04-1</td>
                <td>Active</td>
                <td>
                  <a href="#" className='holiday_edit'>Edit | Delete</a>
                </td>
              </tr>
              <tr>
                <td>05</td>
                <td>Summer Vacation</td>
                <td>2025-06-01</td>
                <td>Active</td>
                <td>
                  <a href="#" className='holiday_edit'>Edit | Delete</a>
                </td>
              </tr>
              <tr>
                <td>05</td>
                <td>Diwali</td>
                <td>2025-06-01</td>
                <td>Active</td>
                <td>
                  <a href="#" className='holiday_edit'>Edit | Delete</a>
                </td>
              </tr>
              <tr>
                <td>05</td>
                <td>Nav ratri</td>
                <td>2025-06-01</td>
                <td>Active</td>
                <td>
                  <a href="#" className='holiday_edit'>Edit | Delete</a>
                </td>
              </tr>
              <tr>
                <td>05</td>
                <td>Rakhi</td>
                <td>2025-06-01</td>
                <td>Active</td>
                <td>
                  <a href="#" className='holiday_edit'>Edit | Delete</a>
                </td>
              </tr>
              <tr>
                <td>05</td>
                <td>Teez</td>
                <td>2025-06-01</td>
                <td>Active</td>
                <td>
                  <a href="#" className='holiday_edit'>Edit | Delete</a>
                </td>
              </tr>
              <tr>
                <td>05</td>
                <td>Ram Navami</td>
                <td>2025-06-01</td>
                <td>Active</td>
                <td>
                  <a href="#" className='holiday_edit'>Edit | Delete</a>
                </td>
              </tr>
              <tr>
                <td>05</td>
                <td>Dashrath Jayanti</td>
                <td>2025-06-01</td>
                <td>Active</td>
                <td>
                  <a href="#" className='holiday_edit'>Edit | Delete</a>
                </td>
              </tr>
              <tr>
                <td>05</td>
                <td>Dashra</td>
                <td>2025-06-01</td>
                <td>Active</td>
                <td>
                  <a href="#" className='holiday_edit'>Edit | Delete</a>
                </td>
              </tr>
              <tr>
                <td>05</td>
                <td>Govardhan Puja</td>
                <td>2025-06-01</td>
                <td>Active</td>
                <td>
                  <a href="#" className='holiday_edit'>Edit | Delete</a>
                </td>
              </tr>
            </table>
          </div>






        </div>
      </div>





    </div>
  )
}

export default page
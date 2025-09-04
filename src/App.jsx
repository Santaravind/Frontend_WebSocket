import React from 'react'

import NotificationList from './Component/NotificationList'
import SendNotification from './Component/SendNotification'
import { Toaster } from 'react-hot-toast'
import SendNotification2 from './SendNotification2'

function App() {
  return (
    <div>
      {/* it wroks well  */}
       {/* <SendNotification/> */}

       <SendNotification2/>
      <NotificationList/>
      <Toaster position="top-right" reverseOrder={false} />
     
    </div>
  )
}

export default App

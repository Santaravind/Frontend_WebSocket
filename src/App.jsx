import React from 'react'

import NotificationList from './Component/NotificationList'
import SendNotification from './Component/SendNotification'
import { Toaster } from 'react-hot-toast'


function App() {
  return (
    <div>
      {/* it wroks well  */}
       <SendNotification/>
      <NotificationList/>
      <Toaster position="top-right" reverseOrder={false} />
     
    </div>
  )
}

export default App

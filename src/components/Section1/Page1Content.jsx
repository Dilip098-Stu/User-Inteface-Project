import React from 'react'
import LeftContent from './Leftcontent'
import RightContent from './RightContent'

const Page1Content = (props) => {

  return (
    <div className='pb-16 pt-6 h-[90vh] flex items-center justify-between gap-10  px-18'>
      <LeftContent />
      <RightContent users={props.users} />
    </div>
  )
}

export default Page1Content

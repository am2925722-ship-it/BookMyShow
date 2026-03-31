import React from 'react'
import { useSelector } from 'react-redux'

const SeatLayout = () => {
    const { seatLayoutDetails } = useSelector((state) => state.seatLayoutDetail);
  return (
    <div className='seat-layout-cont'>

    </div>
  )
}

export default SeatLayout
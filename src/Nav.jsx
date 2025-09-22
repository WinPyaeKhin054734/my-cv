import React from 'react'

function Nav() {
  return (
    <div>
        <div className="min-h-[100px] ">
            <div className="min-h-20 bg-lime-800"></div>
            <div className="min-h-60  flex justify-center items-center">
                <div className="grid lg:grid-cols-2 ">
                    <div className="py-2">
                        <img src="pho.jpg" alt=""  className='size-40 rounded-full object-cover '/>
                    </div>
                    <div className="py-5">
                        <p className='font-bold text-4xl '>Win Pyae Pyae Khin</p>
                        <p className='text-xl py-3 px-3 font-semibold'>Front-end developer</p>
                        <hr />
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Nav
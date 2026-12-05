import React from 'react'

const ProductDescription = () => {
  return (
    <div className='ring-1 ring-slate-900/10 rounded-lg'>
        <div className='flex gap-3'>
            <button className='medium-14 p-3 w-32 border-b-2 border-secondary'>Description</button>
            <button className='medium-14 p-3 w-32'>Care Guide</button>
            <button className='medium-14 p-3 w-32'>Color Guide</button>
        </div>
        <hr className=' h-[1px] w-full'/>
        <div className='flex flex-col gap-3 p-3'>
            <div>
                <h5 className='h5'>Detail</h5>
                <p className='text-sm'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Magnam tempore molestiae, eius velit distinctio sequi alias odio fuga odit quod similique pariatur ea maiores culpa assumenda asperiores perspiciatis accusantium eveniet.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis in ut expedita perspiciatis dolorem optio deserunt excepturi molestias beatae sed!</p>

            </div>
            <div>
                <h5 className='h5'>Benefit</h5>
                <ul className='list-dise pl-5 text-sm text-gray-30 flex flex-col gap-1'>
                    <li className=''>High-quality materials ensure long-lasting duradility and comform</li>
                    <li>Designed to meet the needs of modern , active lifestyle.</li>
                    <li>Available in a wide range of colors and trendy colors.</li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default ProductDescription
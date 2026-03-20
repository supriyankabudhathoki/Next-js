import Link from 'next/link';
import React from 'react'

const Navigation = () => {
  return (
    <div>
       <>
    <header className='grid grid-cols-2'>
        {/* <h1>navigation bar</h1> */}
        <div className="">navbar logo</div>
        <nav>
            <ul className='flex gap-4'>
                <li>
                    <Link href="/">Home</Link>
                </li>
                <li>
                    <Link href="/about">About</Link>
                </li>
                <li>
                    <Link href="/service">Service</Link>
                </li>
                <li>
                    <Link href="/contact">Contact</Link>
                </li>
            </ul>
        </nav>
         
     </header>
     
     </> 
    </div>
  );
}

export default Navigation


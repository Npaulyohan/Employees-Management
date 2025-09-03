'use client'
import React from 'react'
import Link from 'next/link'
import Button from './ul/button'
import { LogOut } from 'lucide-react' 

export default function Navbar() {
  return (
    <nav className='flex text-white items-center justify-between bg-green-600 m-2 p-2 flex-row'>
      <div className='flex items-center justify-evenly'>

        <img src={"./ems.jpg"} width={50} height={50} alt="Logo" />
      </div>

      <Link href={"/"}>Home</Link>
      <Link href={"/about"}>About</Link>
      <Link href={"/sign-in"}>Account</Link>

      <Button 
      title='LogOut'
      classname='text-white bg-red-600 cursor pointer border-none'
      icon={LogOut}
      onPress={() => alert('Logged out')}
      />

    </nav>
  )
}

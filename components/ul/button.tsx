import React from 'react'
interface ButtonProps{
    title: string;
    onPress: ()=> void;
    classname: string;
    icon: React.ComponentType<{size: number}>;
}

export default function Button({title, onPress, classname, icon}:ButtonProps) {
  return (
   <button
   onClick={onPress}
   className={`flex items-center justify-center space -x-2 px-4npy-2 font-semibold rounded-md ${classname}`}
   >
    {icon && React.createElement(icon, { size: 20 })}
    <span>{title}</span>

   </button>
 
  )
}

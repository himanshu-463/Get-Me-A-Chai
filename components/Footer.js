import React from 'react'

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className='bg-blue-950 text-white h-16 flex justify-center items-center px-4'>
      <p className='text-center'>
        Copyright &copy; {year} Get Me A Chai - All rights reserved!
      </p>
    </footer>
  );
}

export default Footer
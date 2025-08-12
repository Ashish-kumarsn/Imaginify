import React from 'react'

const Header = ({ title, subtitle }: { title: string, subtitle?: string }) => {
  return (
    <>
      <h2 className="pl-6 h2-bold text-dark-600">{title}</h2>
      {subtitle && <p className="pl-6 p-16-regular mt-4 text-black">{subtitle}</p>}
    </>
  )
}

export default Header
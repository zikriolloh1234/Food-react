import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Layout = () => {
    return (
        <>
            <div
                className="
                    texts 
                    flex flex-col items-center gap-4 py-4
                    md:flex-row md:gap-6 md:absolute md:left-[-3%] md:top-1
                "
            >
                <Link to="/">Меню</Link>
                <Link to="/Dostavka">Доставка</Link>
                <Link to="/Oplata">Оплата</Link>
                <Link className='bronStolika' to="/bronstolika">Брон столика</Link>
            </div>

            <Outlet />
        </>
    )
}

export default Layout

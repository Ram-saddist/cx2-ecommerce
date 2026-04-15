import React from 'react'
import { Link } from 'react-router-dom'
export default function RegisterSelection() {
    return (
        <div className='container mt-5'>
            <div className="row gap-3 justify-content-center">
                <Link className='col-12 col-sm-4 p-4 btn btn-primary' to="/buyer/register">Buyer</Link>
                <Link className='col-12 col-sm-4 p-4 btn btn-warning' to="/seller/register">Seller</Link>
            </div>
        </div>
    )
}

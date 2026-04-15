import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function ProtectedRoutes({ children, roles }) {
    const { user } = useContext(AuthContext)
    if(!user){
        return <Navigate to="/login" replace/>
    }
    if(roles && !roles.includes(user.role)){
        return <Navigate to="/unauthorized" replace/>
    }
    return children
}

export const Unathorized =()=>{
    return <h2 className='text-danger mt-5 text-center'>You are not authorized to access this page</h2>
}
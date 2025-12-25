import React, { useContext } from 'react';
import { LogInUser } from '../UseContext/UseContext';
import { Navigate, useLocation } from 'react-router-dom';

const PrivateRoute = ({children}) => {
    const [loginUser, setLoginUser] = useContext(LogInUser);
    const location = useLocation();
    return loginUser?.email ? children : <Navigate to='/login' state={{from:location}} replace />
};

export default PrivateRoute;
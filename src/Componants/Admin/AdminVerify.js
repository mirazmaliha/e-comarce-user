import { getAuth } from 'firebase/auth';
import React, { useContext, useEffect } from 'react';
import { app } from '../Firebase/FirebaseConfig';
import { AdminContext } from '../UseContext/UseContext';

const AdminVerify = ({children}) => {
    const auth = getAuth(app);
    const [admin, setAdmin] = useContext(AdminContext);
    useEffect(()=> {
      fetch('https://e-comarce-jdk7.onrender.com/admin', {
        method: "POST",
        headers: {
               "Authorization": `Bearer ${localStorage.getItem('jwt')}` // Include the token in the Authorization header
    }
      })
      .then(res => res.json())
      .then(data => {
          
        setAdmin(data.admin)
        console.log(data.admin, 'admin');
      }).catch(err => {
        console.log(err)
      })
    }, [auth])
    return (
        <div>
            {children}
        </div>
    );
};

export default AdminVerify;
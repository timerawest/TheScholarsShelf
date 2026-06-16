import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


const Logout = ({user, setGlobalUser}) => {
    const navigate = useNavigate();
    const hasRun = useRef(false);

    axios.defaults.withCredentials = true;
    useEffect(() => {
        if (hasRun.current) return; //  stop second run
        hasRun.current = true;

        const confirm = window.confirm("Are you sure you want to logout?");
            if(!confirm){
                navigate(-1);
                return;     
            }
            
                if(user === 'admin') {
                    axios.get('http://localhost:3001/api/auth/logout')
                    .then(() => {
                        setGlobalUser('');
                        navigate('/');
                    });

                }else if (user === 'customer') {
                    axios.get('http://localhost:3001/api/customer/logout')
                    .then(() => { 
                        setGlobalUser('');
                        navigate('/');
                    });
                }
            
        
    }, []); 
}; 

export default Logout
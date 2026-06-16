import React, { useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'


const DeleteBook = ({}) => {
    const navigate = useNavigate();
    const {id} = useParams()
    const hasRun = useRef(false);

    axios.defaults.withCredentials = true;
    useEffect(() => {
        if (hasRun.current) return; //  stop second run
        hasRun.current = true;

        const confirm = window.confirm("Are you sure you want to delete this book?");
        if(!confirm){
            navigate(-1);
            return;
        }else{
            axios.delete(`http://localhost:3001/api/book/${id}`)
                    .then((res) => {
                        if(res.data.deleted)
                        navigate('/books');
                    

                }) .catch(err => console.log.err)
            }   
        
    }, []); 
}; 

export default DeleteBook
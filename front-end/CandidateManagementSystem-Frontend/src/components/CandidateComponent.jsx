import React, { useEffect, useState } from 'react'
import { createCandidate, getCandidate, updateCandidate } from '../services/CandidateService'
import { useNavigate ,useParams} from 'react-router-dom'

const CandidateComponent = () => {
    
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [phone_number,setPhone_Number]=useState('')
    const [current_status,setCurrent_status]=useState('')
    const [resume_link,setResume_link]=useState('')


    const{id}=useParams();
    //validation 
    const [errors, setErrors]=useState({
        name:'',
        email:'',
        phone_number:'',
        current_status:'',
        resume_link:''

    })

        const navigator=useNavigate();

        useEffect(()=>{

            if(id){
                getCandidate(id).then((resposne)=>{
                    setName(resposne.data.name);
                    setEmail(resposne.data.email);
                    setPhone_Number(resposne.data.phone_number);
                    setCurrent_status(resposne.data.current_status);
                    setResume_link(resposne.data.resume_link);
                }).catch(error =>{
                    console.error(error);
                })
            }
        },[id])
    //function handleName= (e) => setName(e.target.value)
    

    // function handleEmail(e){
    //     setEmail(e.target.value);
    // }

    // function handlePhoneNumber(e){
    //     setPhone_Number(e.target.value);
    // }

    // function handleCurrentStatus(e){
    //     setCurrent_status(e.target.value);
    // }

    // function handleResumeLink(e){
    //     setResume_link(e.target.value);
    // }

    //onsubmit 

    function saveOrUpdateCandidate(e){
        e.preventDefault();

        if(validateForm()){
            const candidate={name,email,phone_number,current_status,resume_link}
            console.log(candidate)

            if(id){
                updateCandidate(id,candidate).then((response)=>{
                    console.log(response.data);
                    navigator('/candidates');

                }).catch(error =>{
                    console.error(error);
                })
            }else{
                       createCandidate(candidate).then((response) => {
            console.log(response.data);
            navigator('/candidates');
       }).catch(error =>{
        console.error(error);
       })
            }
            
         
        }
        
    }


    //form validation js
    function validateForm(){
        let valid=true;
        const errorsCopy ={... errors}

        if(name.trim())
        {
            errorsCopy.name ='';
        }
        else{
            errorsCopy.name='name is required';
            valid=false;
        }

        if(email.trim())
        {
            errorsCopy.email ='';
        }
        else{
            errorsCopy.email='email is required';
            valid=false;
        }

        if(phone_number.trim())
        {
            errorsCopy.phone_number ='';
        }
        else{
            errorsCopy.phone_number='phone no is required';
            valid=false;
        }

        if(current_status.trim())
        {
            errorsCopy.current_status ='';
        }
        else{
            errorsCopy.current_status='status of candidate is required';
            valid=false;
        }

        if(resume_link.trim())
        {
            errorsCopy.resume_link ='';
        }
        else{
            errorsCopy.resume_link='resume link is required';
            valid=false;
        }

        setErrors(errorsCopy);

        return valid;
    }


//update

function pageTitle(){
    if(id)
    {
        return  <h2 className='text-center'>Update Candidate</h2>
    }else{
        return <h2 className='text-center'>Add Candidate</h2>

    }
}
    return (
    <div className='container'>
        <br /><br/>
        <div className='row'>
            <div className='card col-md-6 offset-md-3 offset-md-3'>
               {
                    pageTitle()
               }
                <div className='card-body'>

                    <form >

                        <div className='form-group-mb-2'>
                            <label className='form-label'>Name : </label>
                            <input type="text"  placeholder='Enter Candidate Name' name='name' value={name} className={`form-control ${errors.name ? 'is-invalid':''}`} onChange={(e) => setName(e.target.value)}/>
                            {errors.name && <div className='invalid-feedback'>{errors.name}</div>}
                        </div>

                        <div className='form-group-mb-2'>
                            <label className='form-label'>Email : </label>
                            <input type="email"  placeholder='Enter Candidate Email' name='email' value={email} className={`form-control ${errors.email ? 'is-invalid':''}`}  onChange={(e)=>setEmail(e.target.value)}/>
                            {errors.email && <div className='invalid-feedback'>{errors.email}</div>}

                        </div>

                        <div className='form-group-mb-2'>
                            <label className='form-label'>Phone Number : </label>
                            <input type="tel"  placeholder='Enter Candidate phone number' name='phone_number' value={phone_number} className={`form-control ${errors.phone_number ? 'is-invalid':''}`} onChange={(e)=>setPhone_Number(e.target.value)} />
                            {errors.phone_number && <div className='invalid-feedback'>{errors.phone_number}</div>}

                        </div>


                        <div className='form-group-mb-2'>
                            <label className='form-label'>Current Status : </label>
                            <input type="text"  placeholder='Enter Status of Candidate ' name='current_status' value={current_status} className={`form-control ${errors.current_status ? 'is-invalid':''}`} onChange={(e)=>setCurrent_status(e.target.value)}/>
                            {errors.current_status && <div className='invalid-feedback'>{errors.current_status}</div>}

                        </div>

                        <div className='form-group-mb-2'>
                            <label className='form-label'>Resume Link : </label>
                            <input type="url"  placeholder='Enter Candidate Resume Link' name='resume_link' value={resume_link} className={`form-control ${errors.resume_link ? 'is-invalid':''}`} onChange={(e)=>setResume_link(e.target.value)}/>
                            {errors.resume_link && <div className='invalid-feedback'>{errors.resume_link}</div>}

                        </div>


                       <button className='btn btn-outline-success' onClick={saveOrUpdateCandidate}>Submit</button> 
                    </form>
                </div>
           
            </div>

        </div>
    </div>
  )
}

export default CandidateComponent
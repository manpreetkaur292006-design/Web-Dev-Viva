import React , {useEffect,useState} from 'react'

const FetchAPI = () => {
    
    useEffect(()=>{
        const API = fetch('https://jsonplaceholder.typicode.com/users')
        .then((Response)=>Response.fetch(data))
        .then((data)=>Response.JSON(data))
        .catch((error)=>console.log(error))
        API()
     },[])

  return (
    <div>
        <p>{data.Username}</p>
        <p>{data.Email}</p>
    </div>
  )
}

export default FetchAPI

import {useNavigate} from "react-router-dom";
import React, { useState, useEffect } from 'react';
const API = import.meta.env.VITE_API_URL;

function Dashboard() {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
     const token = localStorage.getItem("token")
     const back = ()=> {
        localStorage.removeItem('token');
         return navigate("/login");



     };
     const update = async(taskId , title , completion)=>{
        
        
        try{


            const postTask = {
                  
                    "title" : title,
                    "completed" : completion? false:true
                    
                    
                  };
    
           const response = await fetch(`${API}/tasks/${taskId}`, {
                      method:'PUT',
                      headers: {
                    'Content-Type': 'application/json' ,'Authorization': `Bearer ${token}` },
                     body: JSON.stringify(postTask)
            })
    
        
        
            if (!response.ok) {
        console.error("Update failed:", response.status);
        return alert("Cannot update task");
        }
        fetchTasks();
    }
       
     catch (err) {
        console.error("Error updating task:", err);
        alert("Something went wrong");
    }








     };
     const deleteTask = async(taskId)=>{
        try{
    
           const response = await fetch(`${API}/tasks/${taskId}`, {
                      method:'DELETE',
                      headers: {
                    'Authorization': `Bearer ${token}`}
            })
    
        
        
            if (!response.ok) {
        console.error("Delete failed:", response.status);
        return alert("Cannot delete task");
        }
        fetchTasks();
    }
       
     catch (err) {
        console.error("Error deleting task:", err);
        alert("Something went wrong");
    }






     };
    
    
    const [data,setData]=useState(null);
     const fetchTasks = async ()=>
    {
            
          
            try{
    
                const response = await fetch(`${API}/tasks`, {
                      method:'GET',
            headers: {
        'Authorization': `Bearer ${token}`
    
      }});
            
            

            
                
             
            if ( !response.ok)
            {
                console.error("fetch task failed:", response.status);
                  return alert("Cannot fetch task");

            }
            setData(await response.json());
            
        
             
        }
        catch (error)
        {
            console.error("Error fetching task:", error);
             alert("Something went wrong");
        }
        









    };
    

    const addTask= async ()=>{
        if (!title.trim())
        {
            return alert('empty title');
        }
       
         const postTask = {
                  
                    "title" : title,
                    
                  };
            const response= await fetch(`${API}/tasks`,{
              method:'POST',
              headers:{
                'Content-Type': 'application/json',  'Authorization': `Bearer ${token}`
              },
              body: JSON.stringify(postTask), 

            });
            if ( !response.ok)
            {
                return alert("invalid credentials");

            }
            setTitle("")
            fetchTasks();
          
            

        };



      
 
   

            
    useEffect(() => {
        
            fetchTasks();
        

       
      

        },[]);

    useEffect(() => {
        if (!token || !token.trim())
        
            return navigate("/login");
        

       
      

        },[token, navigate]);

        
   


    
  
  return (
   
    <>

        <div>

            {(data===null ?  <p>Loading</p> : '' )}
            {( data && data.length===0 ?   <p>No tasks</p>  : '' )}



            
            {data && data.map((task)=>(
                
            
                    <div key={task.id} >
                        <p>
                            {task.id},
                            {task.title},
                            {task.completed ? 'done': 'pending'}

                        </p>

                    <button onClick={async () => {
                        await deleteTask(task.id);
                   
                    }}>
            Delete
        </button>

         <button onClick={()=>{

            update(task.id , task.title , task.completed);
           




        }}>
           {task.completed? 'undo':'complete'}
        </button>
                        
                        



                    </div>
            ))}


            


            





        
        </div>
        <div>
            
              <input  className="title" type="text" placeholder='Enter title' value={title} 
                  onChange={(event) => 
                  {
                   
                    setTitle(event.target.value)}
                    
                }/>


             


        </div>
        <button onClick={()=>{

            addTask();
           




        }}>
            create
        </button>
        <button onClick={()=>{

            back();
           




        }}>
            Log out
        </button>
        
    
    

       
      
     
    </>
  )
}




export default Dashboard

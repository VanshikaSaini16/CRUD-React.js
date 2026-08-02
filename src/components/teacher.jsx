import {useEffect, useState } from 'react'
import axios from "axios";

// GET
function Teacher() {
    const [name, setName] = useState("");
    const [subject, setSubject] = useState("");
    const [id, setId] = useState("");
    const [teachers, setTeachers] = useState([]);
    const[username,setUsername]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");

  
    // REGISTRATION
    function handleRegister(){
      axios.post("http://127.0.0.1:8000/api/home6/",{
        username:username,
        email:email,
        password:password,
      })
      .then((response)=> {
        console.log(response.data);
        alert("registration successfull");
        setUsername();
        setEmail();
        setPassword();
      })
      .catch((error)=>{
        console.log(error);
      });
      
    }
    // LOGIN
    function handleLogin(){
      axios.post("http://127.0.0.1:8000/api/login/" ,{
        username:username,
        password:password
      })
      .then((response)=>{
        console.log(response.data);
        alert(response.data.message);
        setUsername();
        setPassword();
      })
      .catch((error)=>{
        console.log(error);
      });

    }
    // LOGOUT
    function handleLogout(){
      axios.post("http://127.0.0.1:8000/api/logout/",{
        withCredentials:true

      })
      .then((response)=>{
        console.log(response.data);
        alert("logout successfully")
      })
      .catch((error)=>{
        console.log(error);
      })
    }
    // GET
    function getTeachers() {
    axios.get("http://127.0.0.1:8000/api/home/")
      .then((response) => {
        setTeachers(response.data);
      })
      .catch((error)=>{
        console.log(error);
      })
  }

  useEffect(() => {
    getTeachers();
  }, []);

    // POST
   function handleSubmit() {
    axios.post("http://127.0.0.1:8000/api/home2/", {
        name: name,
        subject: subject,
      })
      .then((response) => {
        console.log(response.data);
        alert("Submitted successfully");
        setName("");
        setSubject("");
        getTeachers();
      })
      .catch((error) => {
        console.log(error);
      });
  }


  // PUT
  function handlePut(){
  axios.put("http://127.0.0.1:8000/api/home3/",{
      id:id,
      name:name,
      subject:subject
  })
  .then(res =>console.log(res.data))
  .catch(err => console.log(err))
  alert("updated successfully");
  }
  

 // PATCH
 function handlePatch(){
 axios.patch("http://127.0.0.1:8000/api/home4/" ,{
    id:id,
    name:name,
    subject:subject
 })
 .then(res => console.log(res.data))
 .catch(err => console.log(err))
 alert("patched successfully");
 }

 function handleDelete(){
 //DELETE
 axios.delete("http://127.0.0.1:8000/api/home5/" ,{
   data:{
    id:id}
 })
 .then(res =>console.log(res.data))
 .catch(err =>console.log(err))
 alert("teacher deleted successfully");
 }
  return (
    <div>
       
      <input 
        type="int"
        placeholder="mention your id"
        value={id}
        onChange={(e)=> setId(e.target.value)}/>
       <input
type="text"
placeholder="enter your name"
value={name}
 onChange={(e) => setName(e.target.value)}/>

 <input
 type="text"
 placeholder="enter your subject"
 value={subject}
onChange={(e)=> setSubject(e.target.value)}/>
{/*        
        <button onClick ={handleSubmit}>
            submit
        </button> */}
        <button onClick={handlePut}>
            update
        </button>
        <button onClick={handlePatch}>
            patch
        </button>
        <button onClick={handleDelete}>
            deletee
        </button>
        <button onClick ={handleSubmit}>
            submit
        </button>
        
     <hr />
     <h1>REGISTER</h1>
<input
type="text"
placeholder="enter your name"
value={username}
onChange={(e)=> setUsername(e.target.value)}/>

<input
type="text"
placeholder="enter your email"
value={email}
onChange={(e)=> setEmail(e.target.value)}/>

<input 
type="text"
placeholder="enter password"
value={password}
onChange={(e)=> setPassword(e.target.value)}/>
<button onClick={handleRegister}>
  submit
</button>
<h1>LOGIN</h1>
<input
type="text"
placeholder="enter the username"
value={username}
onChange={(e)=> setUsername(e.target.value)}/>
<input
type="text"
placeholder="enter password"
value={password}
onChange={(e)=> setPassword(e.target.value)}/>
<button onClick={handleLogin}>
  Loginn
</button>
<h1>LOGOUT</h1>
<button onClick={handleLogout}>
  logout
</button>


{teachers.map((teacher) => (
  <div key={teacher.id}>
    {teacher.name}
    {"|"}
    {teacher.subject}
  </div>
))}
  
    </div>

  )
}

export default Teacher;

import { useState } from 'react';
import './App.css'
import { getDatabase, ref, set } from "firebase/database";


function App() {
  
const [task, setTask]=useState("")
const [error, setError]=useState("")
  const db = getDatabase();
  // ===============
const handleInput =(e)=>{
setTask(e.target.value);

}
// =======================
const handleclick =()=>{
console.log("add Task click");
if(!task){
setError("Task is Missing")
}
else{
 set(ref(db, 'todoTask/'), {
    taskName: task,
    
  });
  
}
}
  return (
    <>
      <div className="bg-violet-400 py-[100px]">
        <div className="max-w-[1320px] mx-auto">
          <div className="w-[600px] mx-auto">
            <input 
            onChange={handleInput}
            type="text" className='px-[25px] py-[10px] rounded-2xl bg-transparent border border-white placeholder:text-white outline-0 block' placeholder='Enter Your Task ' />
            {error &&
            <div className="bg-gray-300 w-[200px] px-2 py-3 mt-2 rounded-2xl">
              {/* Task is Missing */}
              {error}
            </div>
            }
            <button className='px-[25px] py-[10px] rounded-2xl bg-amber-900 text-amber-50 mt-2' onClick={handleclick}>Add Task</button>
          </div>
          {/* ======================= */}
             <div className="overflow-x-auto mt-3">
  <table className="mx-auto w-[600px] text-left text-sm rounded-lg overflow-hidden">
    <thead className="bg-gradient-to-r from-pink-500 to-purple-500 text-white">
      <tr>
        <th className="px-6 py-3">Name</th>
        <th className="px-6 py-3">Email</th>
        <th className="px-6 py-3">Role</th>
        <th className="px-6 py-3 text-center">Actions</th>
      </tr>
    </thead>
    <tbody className="bg-white">
      <tr className="border-b hover:bg-pink-50 transition">
        <td className="px-6 py-4">John Doe</td>
        <td className="px-6 py-4">john@example.com</td>
        <td className="px-6 py-4">Admin</td>
        <td className="px-6 py-4 flex justify-center gap-2">
          <button className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded shadow-sm">
            Edit
          </button>
          <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded shadow-sm">
            Delete
          </button>
        </td>
      </tr>
      {/* Repeat <tr> for more rows */}
    </tbody>
  </table>
</div>
          {/* ============================= */}
        </div>
      </div>
      
      {/* =========================== */}
    

       
   

    </>
  )
}

export default App

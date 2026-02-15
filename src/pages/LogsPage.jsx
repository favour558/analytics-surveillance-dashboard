 import { useFetchLogs } from "../hooks/useFetchLogs";
 import { useQuery } from "@tanstack/react-query";
  import LogTable from "../components/LogTable";
  import { useState } from "react";
   import UserCard from "../components/UserCard";
   import { Link } from "react-router-dom";
    function LogsPage () {
     const {fetchUserData} = useFetchLogs ();
      const {data,errors,isLoading} = useQuery({
        queryKey: ['logs'],
        queryFn: fetchUserData
      })
       const [input,setInput] = useState('')
       
     if (isLoading) {
        return <p>Loading</p>
     }else if (errors) {
        return <p>Error:{errors} </p>
     }
      
        //  DECLARING INPUT
     
      const filteredLogs = data.filter (user => user.name.toLowerCase().includes(input.toLowerCase()))
        return (
            <div>

                <input className="w-full p-1 rounded-md border-2 border-blue-400 m-1" onChange={(e) => setInput(e.target.value)} type="text" placeholder="Search..." value={input} />
         
           {filteredLogs.length === 0 && <p>No logs found</p>}
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {filteredLogs.map (user => (
              <div key={user.id}>{user.name}-{user.email}-{user.phone}
                 <UserCard key={user.id} user = {user} />
               </div>
            ))}
            </div>
            <nav>
             <Link className="w-fit bg-blue-700 text-white rounded-md p-1 mt-4" to={'/login'}>Back to Login</Link>
            </nav>
            </div>
        )
   }
    export default LogsPage 
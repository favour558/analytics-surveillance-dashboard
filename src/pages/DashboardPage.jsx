  import { useAuth } from "../hooks/useAuth"
 import { Link } from "react-router-dom"
function DashboardPage () {
   const {user,logout} = useAuth ()
    return (
        <div className="max-w-lg m-auto bg-blue-200 mt-6 rounded-md p-1 text-center">
         <h1 className="font-bold text-lg p-1">Welcome {user?.name} </h1>
         <p className="m-2">Logs will be displayed here</p>
          <div className="flex gap-4 justify-center">
          <button className="bg-green-600 w-fit text-white text-md rounded-md p-1" onClick={logout}>Logout</button>
        <Link className="w-fit bg-blue-700 text-white rounded-md p-1" to={'/logs'}>Go to Logs</Link>
         </div>
        </div>
    )
}
export default DashboardPage
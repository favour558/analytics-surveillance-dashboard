 import { useForm} from "react-hook-form";
 import { zodResolver } from "@hookform/resolvers/zod";
 import {z} from 'zod'
  import { useAuth } from "../hooks/useAuth";
  import { Navigate } from "react-router-dom";
 
  function LoginPage () {
   const schema = z.object ({
    name: z.string().min (3,'characters must be atleaset 3 characters'),
    password: z.string().min (6,'Password must be atleast 6 letters'),
    email: z.string().email('Email is required')
   });
    //   EXTRACTING REGISTER FORM USEFORM
    const {register,handleSubmit,formState: {errors}} = useForm({
        resolver: zodResolver(schema)
    })

    //   CONSUMING AUTHCONTEXT DATA
   const {login,user} = useAuth()
     const loginData = (data) => {
        login (data);
     }
     if (user) {
       return  <Navigate to={'/dashboardpage'} replace />
     }
    return (
        <div className=" max-w-xl p-3 rounded-md mt-6  bg-gray-200 h-full ">
           <h1 className="text-center text-lg m-1">Welcome Back</h1>
       <form  onSubmit={handleSubmit(loginData)}>
           {/* NAME INPUT */}
         <label >Name:</label>
        <input className="bg-white p-1 rounded-md w-full m-1" type="text" {...register('name')} placeholder="Enter your name" />
      {errors.name && <p className="text-red-500">{errors.name.message} </p>}
        {/* PASSWORD INPUT */}
        <label>Password:</label>
        <input  className="bg-white p-1 rounded-md w-full m-1" type="password" {...register ('password')} placeholder="Enter password" />
          {errors.password && <p className="text-red-500">{errors.password.message} </p>}
            {/* EMAIL INPUT */}
          <label>Email:</label>
          <input  className="bg-white p-1 rounded-md w-full m-1" type="email" {...register('email')} placeholder="Enter email" />
          {errors.email && <p className="text-red-500">{errors.email.message} </p>}
          <button className="w-full bg-green-500 p-1 text-center text-white rounded-md font-semibold m-1" type="submit">Login</button>
       </form>
        </div>
    )
  }
  export default LoginPage
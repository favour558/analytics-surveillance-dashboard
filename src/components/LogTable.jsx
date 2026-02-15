

  function LogTable ({data}) {

   return (
    <div>
        {data.map (user => (
         <div key={user.id}>{user.name}-{user.email}-{user.phone} </div>
         
        ))}
    </div>
   )

  }

  export default LogTable
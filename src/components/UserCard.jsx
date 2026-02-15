

  function UserCard ({user}) {
     

    return (
        <div>
         <div>Name:{user.name} </div>
         <div>Email: {user.email} </div>
         <div>Phone: {user.phone} </div>
        </div>
    )
  }
  export default UserCard
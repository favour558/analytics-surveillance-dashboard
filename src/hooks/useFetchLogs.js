
export function useFetchLogs () {
   const fetchUserData = async () => {
      const res = await fetch ('https://jsonplaceholder.typicode.com/users');
       if (!res.ok) {
        throw new Error (`HTTPS ERROR: Try again later ${res.status}`)
       }
        return res.json ();
   }
    
   return {fetchUserData}
}

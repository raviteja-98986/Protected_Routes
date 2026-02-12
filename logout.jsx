export default function Logout(){
    localStorage.removeItem('access_token');
    return (
        <>
        <h1>user logged out</h1>
        </>
    )
}
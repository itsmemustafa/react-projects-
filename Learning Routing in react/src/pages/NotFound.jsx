import { useNavigate } from 'react-router'
export default function NotFound()
{
    const navigate=useNavigate();

    setTimeout(()=>{
        navigate('/')
    },4000)
    return(
        <div>
            <h1>404</h1>
            <p>Page not found</p>
            <button onClick={()=>navigate('/')}>Go to home</button>
        </div>
    )
}
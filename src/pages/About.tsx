import {  Outlet } from 'react-router-dom';
import { Counter } from './src/app/features/counter/Counter';

const About = () => {

    // const navigate = useNavigate();


    // useEffect(()=> {
    //     navigate(-1)
    // }, [])


  return (
    <>
    <div>About</div>
  
    <Counter/>
<Outlet/>
    </>
  )
}

export default About
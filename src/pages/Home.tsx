import { Link } from 'react-router-dom';
import { Counter } from './src/app/features/counter/Counter';

export const Home = () => {
  return (
    <>
    <div>Home</div>
    <a href="/about">about</a>
    <Link to="/about">about</Link>
    <Counter/>
    </>
  )
}
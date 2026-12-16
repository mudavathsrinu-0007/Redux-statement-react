import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { Home } from './pages/Home';
import { Booking } from './pages/Booking';
import BookingParams from './pages/BookingParams';
import Me from './pages/Me';
import About from './pages/About';
import Protected from './components/protected';
import { Provider } from 'react-redux';
import { store } from './pages/src/app/store';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Home/>,
    errorElement: <div>Error loading the page</div>
  },

  {
    path: "/about",
    element: <Protected children={<About />} />,
    children: [
     {
      path: "shivam",
      element: <Protected><Me /></Protected>
     }
    ]
  },
  {
    path: "booking",
    element: <Booking/>,
    children: [
 {
      path: ":id",
      element: <BookingParams/>
    },



    ]
  },
    
   


]);


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>


      
  <RouterProvider router={router} >
  </RouterProvider>

  </Provider>
  </StrictMode>,
)

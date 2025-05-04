import { lazy, Suspense } from 'react';
import {
    createBrowserRouter,
  } from "react-router";
import Root from "../Pages/Root/Root";
import ErrorDetail from '../Pages/Error/ErrorDetail';
import { Loader } from '../Components/Loader/Loader';
const Home = lazy(() => import('../Pages/Home/Home'));
const Booking = lazy(() => import('../Pages/Booking/Booking'));
const Blogs = lazy(() => import('../Pages/Blogs/Blogs'));
const Error = lazy(() => import('../Pages/Error/Error'));
const DoctorDetails = lazy(() => import('../Components/DoctorDetails/DoctorDetails'));

const useBooking = fetch('doctors.json').then(res=>res.json());

  export const router = createBrowserRouter([
    {
      path: "/",
      Component:Root,
      errorElement:<Error></Error>,
      children: [
        {
            index: true,
            path: "/",
            Component:Home,
        },
        {
          index: true,
          path: "/booking",
          element:<Suspense fallback={<Loader/>}><Booking useBooking={useBooking}/></Suspense>,
      },
      {
        path: "/doctors/:id",
        loader:()=>fetch("doctors.json"),
        Component:DoctorDetails,
        errorElement:<ErrorDetail></ErrorDetail>,
    },
      {
        index: true,
        path: "/blog",
        Component:Blogs,
    }
      ]
    },
  ]);
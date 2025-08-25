import './App.css'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Menu from './pekegs/menu/menu'
import Layout from './layout/layout'
import Oplata from './pekegs/oplata/oplata'
import Dostavka from './pekegs/dostavka/dostavka'
import Bronstolika from './pekegs/bronstolika/bronstolika'



function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Menu></Menu>,
        },
        {
          path: "/dostavka",
          element: <Dostavka />,
        },
        {
          path: "/oplata",
          element: <Oplata />,
        },
        {
          path: "/bronStolika",
          element: <Bronstolika />,
        },
      ]
    }
  ])

  return (
    <RouterProvider router={router} />
  )
}

export default App

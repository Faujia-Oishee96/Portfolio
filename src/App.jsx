
import { RouterProvider } from "react-router/dom";
import router from './Component/Routes/Routes'

function App() {
 

  return (
     <div>
         <RouterProvider router={router} />,
     </div>
  )
}

export default App

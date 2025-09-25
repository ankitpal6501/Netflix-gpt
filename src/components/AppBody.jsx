import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import SignUp from './SignUp';

const AppBody = () => {
  const router = createBrowserRouter([
    { path: "/"},
    { path: "/signup", Component: <SignUp/>},
  ]);
  return (
    <RouterProvider router={router}>
      <div>AppBody</div>
    </RouterProvider>
  )
}

export default AppBody
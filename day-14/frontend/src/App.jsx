import { router } from "./app.routes"
import { AuthProvider } from "./features/auth/auth.context"
import { PostProvider } from "./features/post/post.context"
import Nav from "./features/shared/components/Nav"
import "./features/shared/global.scss"
import { RouterProvider } from "react-router"

function App() {

  return (
    <>
    <AuthProvider>
    <PostProvider>
      <RouterProvider router={router} />
    </PostProvider>
    </AuthProvider>

    </>
  )
}

export default App

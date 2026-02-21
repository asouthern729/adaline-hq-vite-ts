// Components
import * as Components from './components'

function Layout({ children }: { children: React.ReactNode }) {

  return (
    <div className="flex flex-col justify-between min-h-screen bg-base-200">
      <div className="navbar bg-base-100 shadow-sm px-4">
        <Components.Header />
        <Components.SignInBtn />
      </div>
      <main className="container mx-auto p-6">
        {children}
      </main>
      <Components.Footer />
    </div>
  )
}

export default Layout

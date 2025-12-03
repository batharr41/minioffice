import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { Route, Switch } from 'wouter'
import { Home } from './home/Home'
import { Docs } from './docs/Docs'
import { Sheets } from './sheets/Sheets'
import { Pics } from './pics/Pics'
import { Settings } from './settings/Settings'

function App() {
  return (
    <div className="flex h-screen w-full bg-slate-100 font-sans text-slate-900 overflow-hidden selection:bg-blue-200 selection:text-blue-900">
      <Sidebar />
      <main className="flex-1 relative flex flex-col h-screen overflow-hidden ">
        <Header />
        <div className="flex-1 min-h-0  overflow-hidden relative">
          <Switch >
            <Route path={"/"} component={Home} />
            <Route path={"/docs"} component={Docs} />
            <Route path={"/sheets"} component={Sheets} />
            <Route path={"/pics"} component={Pics} />
            <Route path={"/settings"} component={Settings} />
          </Switch>
        </div>
      </main>
    </div>
  )
}

export default App

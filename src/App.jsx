import {BrowserRouter,Route,Routes} from 'react-router'
import Home from "./Pages/Home"
import Menu from './Pages/Menu'
import Detail from './Pages/Detail'


function App(){  
  return (
    <BrowserRouter>
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/Menu/:foodname' element={<Menu/>}/>
  <Route path='/Detail/:id' element={<Detail/>}/>

</Routes>
</BrowserRouter>
  )
}

export default App




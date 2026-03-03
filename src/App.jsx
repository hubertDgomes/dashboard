import { Route, Routes } from 'react-router-dom'
import './App.css'
import RootLayout from './components/layouts/RootLayout'
import ShowProduct from './components/pages/ShowProduct'
import AddProduct from './components/pages/AddProduct'

function App() {


  return (
    <>
     <Routes>
      <Route path='/' element={<RootLayout/>}>
        <Route path='/' element={<AddProduct/>}/>
        <Route path='/show' element={<ShowProduct/>}/>
      </Route>
     </Routes>
    </>
  )
}

export default App

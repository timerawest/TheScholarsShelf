import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Books from './components/Books';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AddBook from './components/AddBook';
import CreateAccount from './components/CreateAccount';
import Account from './components/Account';
import Logout from './components/Logout';
import EditBook from './components/EditBook';
import DeleteBook from './components/DeleteBook';
import Cart from './components/Cart';
import { useState } from 'react';
import Description from "./components/Description";
import { CartProvider } from './components/Cart';
import FinalOrder from "./components/FinalOrder";
import Payment from './components/Payment';
import Admin from "./components/Admin";
import AdminOrders from './components/AdminOrders';
import Customers from "./components/Customers";
import CustomerOrders from "./components/CustomerOrders";
import AdminOrderBooks from "./components/AdminOrderBooks";
import AddAdmin from './components/AddAdmin';


function App() {
  const [user, setGlobalUser] = useState('')
  return (
    <CartProvider>
    <BrowserRouter>
      <Navbar user = {user}/>
      <Routes>
        <Route path="/" element={<Home />}> </Route>
        <Route path="/books" element={<Books user={user} />}> </Route>
        <Route path="/addbook" element={<AddBook />}> </Route>
        <Route path="/addadmin" element={<AddAdmin />}> </Route>
        <Route path="/adminorderbooks" element={<AdminOrderBooks />}> </Route>
        <Route path="/book/:id" element={<EditBook />}> </Route>
        <Route path="/delete/:id" element={<DeleteBook />}> </Route>
        <Route path="/createaccount" element={<CreateAccount />}> </Route>
        <Route path="/dashboard" element={<Dashboard />}> </Route>
        <Route path="/account" element={<Account />}> </Route>
        <Route path="/customers" element={<Customers />} />
        <Route path="/customerorders" element={<CustomerOrders />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/adminorders" element={<AdminOrders />} />
        <Route path="/cart" element={<Cart />}> </Route>
        <Route path="/finalorder" element={<FinalOrder />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/description/:id" element={<Description />}> </Route>
        <Route path="/login" element={<Login setGlobalUser = {setGlobalUser} />}> </Route>
        <Route path="/logout" element={<Logout user={user} setGlobalUser = {setGlobalUser} />}> </Route>
      </Routes>
    </BrowserRouter>
    </CartProvider>
  );
}

export default App;

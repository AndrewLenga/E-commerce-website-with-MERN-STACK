import {BrowserRouter, Route, Routes } from "react-router-dom";
import UserLayout from "./component/Layout/UserLayouts";
import Home from "./pages/Home";
import {Toaster} from "sonner"
import AdminLayout from "../component/Admin/AdminLayout";

const App = () => {
    return (
        <BrowserRouter 
        future={{v7_startTransition: true, v7_relativeSplatPath: true}}
        >
            <Toaster position = "top-right"/>
            <Routes>
                <Route path="/" element= {<UserLayout/>}/>
                <Route index element={<Home />} />
                <Route path="login" element={<Login />}/>               
                <Route path="register" element={<Register/>}/>
                <Route path="profile" element={<Profile/>}/>
                <Route path="collections/:collection" element={<CollectionPage />}/>
                <Route path="product/:id" element={<ProductDetails />}/>
                <Route path="checkout" element={<Checkout />}/>
                <Route 
                path="order-confirmation" 
                element={< OrderConfirmationPage/>}
                />
                <Route path="order/:id" element={<OrderDetailsPage />}/>
                <Route path="my-orders/:id" element={<MyOrdersPage />}/>
                <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminHomePage />}/>                
                <Route path="users" element={<UserManagement />} />
                <Route path="products" element={<ProductManagement />} />
                <Route path="orders" element={<OrderManagement />}/>
                </Route>
        </Routes>
        </BrowserRouter>
    );
};
export default App;
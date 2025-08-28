import { Routes } from '@angular/router';
import { HomeComponent } from './components/user_pages/home/home.component';
import { ShopComponent } from './components/user_pages/shop/shop.component';
import { CartComponent } from './components/user_pages/cart/cart.component';
import { OrdersComponent } from './components/user_pages/orders/orders.component';
import { ContactComponent } from './components/user_pages/contact/contact.component';
import { AccountComponent } from './components/user_pages/account/account.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { CheckoutComponent } from './components/user_pages/checkout/checkout.component';
import { ProductDetailsComponent } from './components/user_pages/product-details/product-details.component';
import { LogoutComponent } from './components/logout/logout.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/user_pages/register/register.component';
import { MainLayoutComponent } from './components/layout/main-layout/main-layout.component';
import { AuthLayoutComponent } from './components/layout/auth-layout/auth-layout.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { AdminLayoutComponent } from './components/layout/admin-layout/admin-layout.component';
import { UserLayoutComponent } from './components/layout/user-layout/user-layout.component';
import { DashboardComponent } from './components/admin_pages/dashboard/dashboard.component';
import { AddAdminComponent } from './components/admin_pages/add-admin/add-admin.component';
import { AddProductComponent } from './components/admin_pages/add-product/add-product.component';
import { ProductsComponent } from './components/admin_pages/products/products.component';
import { EditProductComponent } from './components/admin_pages/edit-product/edit-product.component';

// this is used to define the routes of the application
// aka the links that are pressed to transition to certain page/component

export const routes: Routes = [
    {path:'', redirectTo:'login', pathMatch:'full'},

    {path:'',component:AuthLayoutComponent,
        children:[
        {path:'signup', component:RegisterComponent ,title:'SignUp | page',},
        {path:'login', component:LoginComponent ,title:'login | page'},
        {path:'resetpassword', component:ResetPasswordComponent ,title:'Reset Password | page'}
    ]},

    {path : '', component:MainLayoutComponent ,
        children : [
            {path:'', component:AdminLayoutComponent ,title:'Admin | page',
                children:[
                    {path:'dashboard', component:DashboardComponent ,title:'Dashboard | page'},
                    {path:'addadmin', component:AddAdminComponent ,title:'Add Admin | page'},
                    {path:'addproduct', component:AddProductComponent ,title:'Add Product | page'},
                    {path:'products', component:ProductsComponent ,title:'Products | page',
                        children:[
                        {path:'editproduct', component:EditProductComponent ,title:'Edit Product | page'},
                    ]}
                ]
            },    
            {path:'', component:UserLayoutComponent ,title:'User | page',
                children : [
                    {path:'home', component:HomeComponent ,title:'Home | page',},
                    {path:'shop', component:ShopComponent ,title:'Shop | page',},
                    {path:'cart', component:CartComponent ,title:'Cart | page',
                        children:[
                        {path:'checkout', component:CheckoutComponent, title:'Checkout | page' }
                        ]
                    },
                    {path:'orders', component:OrdersComponent ,title:'Orders | page',},
                    {path:'contact', component:ContactComponent ,title:'Contact Us | page',},
                    {path:'account', component:AccountComponent ,title:'Your Account | page',},
                    {path:'products/:id', component:ProductDetailsComponent ,title:'Product | page',}
                    
                ]
            },
            {path:'logout', component:LogoutComponent ,title:'Logout | page',}
        ]        
    },
    {path:'**', component:NotFoundComponent ,title:'Not-Found | page'}

]



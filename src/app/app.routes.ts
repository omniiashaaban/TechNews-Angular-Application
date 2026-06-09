import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { NotFound } from './Pages/not-found/not-found';
import { About } from './Pages/about/about';
import { Posts } from './Pages/posts/posts';
import { Register } from './Pages/register/register';
import { Login } from './Pages/login/login';


export const routes: Routes = [
    {path:'', redirectTo:"login", pathMatch:"full"}
     ,{path:'register', component:Register}
      ,{path:'login', component:Login}
    ,{path:'home', component:Home}
    ,{path:'posts', component:Posts}
    ,{path:'about', component:About}
    ,{path:'**', component:NotFound}
];
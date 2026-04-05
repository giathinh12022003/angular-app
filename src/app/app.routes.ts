import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { LoginPage } from './pages/login-page/login-page';
import { AboutPage } from './pages/about-page/about-page';

export const routes: Routes = [
    {
        path: "",
        redirectTo: "home-page",
        pathMatch: "full"
    },
    {
        path: "login-page",
        component: LoginPage
    },
    {
        path: "home-page",
        component: HomePage
    },
    {
        path: "about-page",
        component: AboutPage
    }
];

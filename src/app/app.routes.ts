import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';
import { Singlepage } from './singlepage/singlepage';

export const routes: Routes = [
    { path: "" ,component: Home},
    { path: "about", component: About },
    { path: "products", component: Products },
    { path: "contact", component: Contact },
    { path: "singlepage/:id", component: Singlepage}
    
];

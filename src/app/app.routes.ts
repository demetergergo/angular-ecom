import { Routes } from '@angular/router';
import { ProductsListComponent } from './pages/products-list.component/products-list.component';
import { CartComponent } from './pages/cart.component/cart.component';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        component: ProductsListComponent
    },
    {
        path: 'cart',
        component: CartComponent
    }
];

import { Routes } from '@angular/router';
import { LoginComponentComponent } from "./component/login-component/login-component.component";
import { HomeComponentComponent } from "./component/home-component/home-component.component";

export const routes: Routes = [
    {path: '', component: LoginComponentComponent},
    {path: 'home', component: HomeComponentComponent}
];

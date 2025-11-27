import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { AddmeubleComponent } from './add-meuble/add-meuble';
import { meublesComponent } from './meubles/meubles';
import { UpdatemeubleComponent } from './update-meuble/update-meuble';
import { RechercheParMateriauComponent } from './recherche-par-materiau/recherche-par-matériau';
import { RechercheParNom } from './recherche-par-nom/recherche-par-nom';
import { Login } from './login/login';
import { Forbidden } from './forbidden/forbidden';
import { meublesguard } from './services/meuble-guard';
import { ListeMateriauComponent } from './liste-materiau/liste-materiau';

export const routes: Routes = [
    {path:"meubles",component:meublesComponent},
    {path:"add-meuble",component:AddmeubleComponent,canActivate:[meublesguard]},
    {path:"update-meuble/:id",component:UpdatemeubleComponent},
    {path: "RechercheParMateriau", component : RechercheParMateriauComponent},
    { path: 'rechercheParNom', component: RechercheParNom },
    {path:'login',component:Login},
    {path:'app-forbidden',component:Forbidden},
    {path:"",redirectTo:"meubles",pathMatch:"full"},
    {path:'listemateriaux',component:ListeMateriauComponent},
];
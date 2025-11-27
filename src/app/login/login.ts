import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { User } from '../model/user.model';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styles: ``
})
export class Login {
  user = new User();
  erreur: boolean | null = null;  // instead of false
  constructor(private authService : Auth,
    private router: Router) { }
    

    onLoggedin(){
      console.log(this.user);
       let isValidUser: Boolean = this.authService.SignIn(this.user);
      if (isValidUser) {
        this.erreur = null;          // clear error on success
        this.router.navigate(['/']);
}     else {
        this.erreur = false;         // set error only on failure
        alert('Login ou mot de passe incorrecte!');
}

      }
      
}
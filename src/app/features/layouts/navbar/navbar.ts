import {Component,computed,inject,OnInit,PLATFORM_ID,signal} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { initFlowbite } from 'flowbite';
import { AuthenticationService } from '../../../core/Auth/Services/authentication-service';
import { CartService } from '../../../core/Services/cart-service';
interface User {
  name: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  authService = inject(AuthenticationService);
  loggedUser = computed(() => this.authService.isLogged());
  platform = inject(PLATFORM_ID);
  router = inject(Router);
  userData = signal<User | null>(null);
  cartService = inject(CartService)

  // dropdown states //
  desktopDropDown = signal(false);
  mobileDropDown = signal(false);
  toggleDesktop() {
    this.desktopDropDown.set(!this.desktopDropDown());
  }
  toggleMobile() {
    this.mobileDropDown.set(!this.mobileDropDown());
  }
  // ------------------------------ //

  ngOnInit(): void {
    initFlowbite();

    // check if user data exists //
    const data = localStorage.getItem('userData');
    if (data) {
      this.userData.set(JSON.parse(data));
    }
  }

  // logout function //
  signingOut = signal<boolean>(false);
  signOut() {
    if (isPlatformBrowser(this.platform)) {
      localStorage.removeItem('userToken');
      localStorage.removeItem('userData');
    }

    this.signingOut.set(true);

    setTimeout(() => {
      this.signingOut.set(false);
      this.authService.isLogged.set(false);
    }, 1800);

    setTimeout(() => {
      this.router.navigate(['/home']);
    }, 2000);
  }


}
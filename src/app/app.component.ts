import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/user_pages/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,NavbarComponent],    // router outlet is used to transition between the different compoenents of the same outlet
  // of the same part (have the same layout)

  // there is also [RouterLink] which does the same work of href but instead of transitioning to different url,
  // it transitions to different path , from the ones defined in app.routes.ts file
  // it is used instead of href to prevent refresh between the components (in this case the different pages with NavBar fixed)  

  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Ecommerce-frontend';
}

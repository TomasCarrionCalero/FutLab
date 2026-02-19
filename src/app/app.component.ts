import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
            
            <section class="content">
                 <!--<app-home></app-home>   -->
                 <router-outlet></router-outlet> 
            </section>         
            `,
  imports: [RouterOutlet],
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'FutLab';
}

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WebService } from './services/web.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  constructor(private webService: WebService) {
    const theme = localStorage.getItem("mode") || "light";
    document.documentElement.dataset['theme'] = theme;
    document.documentElement.classList.value = "";
    document.documentElement.classList.add(theme);
  }
}

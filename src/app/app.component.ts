import { Component } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { Subscription } from 'rxjs';

export let browserRefresh = false;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'audit-ti-frontend';

  subscription: Subscription;

  constructor(private readonly router: Router) {
    this.subscription = this.router.events.subscribe((event) => {
        if (event instanceof NavigationStart) {
          browserRefresh = !this.router.navigated;
        }
    });

    this.router.navigate(['/dashboard']);
  }
}

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Email } from './email/email';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Email],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('student-management');
}

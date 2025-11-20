import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormControlName,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { EmailService } from '../services/email-service';

@Component({
  selector: 'app-email',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './email.html',
  styleUrl: './email.css',
})
export class Email {
  // otp section hidden
  showOtp = false;

  emailValidation = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
  });

  constructor(private emailService: EmailService) {}

  get email(): any {
    return this.emailValidation.get('email');
  }
  onSubmit() {
    console.log(this.emailValidation.value.email);
    if (this.emailValidation.valid) {
      this.showOtp = true; // Show OTP section
    } else {
      this.emailValidation.markAllAsTouched();
    }
    this.emailService.verifyEmail(this.emailValidation.value.email!).subscribe({});
  }

  //***************** */ outo jumb one otpfield to another otpfield********************
  move(event: any, index: number) {
    const input = event.target;
    input.value = input.value.replace(/\D/g, '').slice(-1);

    // If value entered → move to next
    if (input.value && index < 5) {
      const next = document.getElementById('otp' + (index + 1));
      next?.focus();
    }

    // If Backspace and empty → move to previous
    if (event.key === 'Backspace' && index > 0) {
      const prev = document.getElementById('otp' + (index - 1));
      prev?.focus();
    }
  }

  clearOtp() {
    for (let i = 0; i < 6; i++) {
      const el = document.getElementById('otp' + i) as HTMLInputElement;
      if (el) el.value = '';
    }
    document.getElementById('otp0')?.focus();
  }
}

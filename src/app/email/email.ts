import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmailService } from '../services/email-service';
import { Router, RouterLink } from '@angular/router';
import { BackendMessageType } from '../enums/enums';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-email',
  imports: [ReactiveFormsModule, NgIf, RouterLink],
  templateUrl: './email.html',
  styleUrl: './email.css',
})
export class Email {
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////variables declaretion here ////////////////////////////////////////
  //////////////////////////////////////////////////////////////////////////////////////////////////////////
  toastrMessage = '';
  otpConfirmMessage = '';
  // otp section hidden
  showOtp = false;
  otpValues: string[] = ['', '', '', '', '', ''];
  verifiedEmail: string = '';

  emailValidation = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'),
    ]),
  });
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////  constructor ///////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////
  constructor(
    private emailService: EmailService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  get email(): any {
    return this.emailValidation.get('email');
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////sound notification message//////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  playSound(soundPath: string) {
    const audio = new Audio();
    audio.src = soundPath;
    audio.load();
    audio.play();
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////eamil verification code//////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////
  onSubmit() {
    console.log(this.emailValidation.value.email);

    if (this.emailValidation.valid) {
      this.emailService.verifyEmail(this.emailValidation.value.email!).subscribe({
        next: (response) => {
          this.showOtp = true;

          this.verifiedEmail = this.email;
          if (response.body?.message === BackendMessageType.EMAIL_ALREADY_VERIFIED_MSG_PREFIX) {
            this.toastrMessage = response.body.message;
          }
          if (response.body?.message === BackendMessageType.EMAIL_IS_ALREADY_VERIFIED) {
            this.toastrMessage = response.body.message;
          }

          if (
            response.body?.message.startsWith(BackendMessageType.OTP_ALREADY_SENT_TO_THIS_EMAIL)
          ) {
            this.toastrMessage = response.body.message;
          }

          if (response.body?.message?.startsWith(BackendMessageType.NEW_OTP_SENT_AND_VALID_TILL)) {
            this.toastrMessage = response.body.message;
          }
          this.toastr.info(this.toastrMessage, 'info', {
            timeOut: 4000,
            closeButton: true,
            progressBar: true,
          });

          this.playSound('./assets/Top 5 notification sounds 🔥 shorts (mp3cut.net).mp3');
          console.log('Status:', response.status);
          console.log('Message:', response.body);
        },
        error: (err) => {
          console.error('Error:', err);
          alert('Failed to initiate email verification. Please try again.');
        },
      });
    } else {
      this.emailValidation.markAllAsTouched();
    }
  }

  //////////////////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////// outo jumb one otpfield to another otpfield/////////////////////////////////
  //////////////////////////////////////////////////////////////////////////////////////////////////////////////
  move(event: any, index: number) {
    const input = event.target;
    input.value = input.value.replace(/\D/g, '').slice(-1);
    this.otpValues[index] = event.target.value;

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

    // check if all OTP fields filled
    if (this.otpValues.every((val) => val !== '')) {
      this.verifyOtp(); // call backend only after all 6 digits
    }
  }

  clearOtp() {
    for (let i = 0; i < 6; i++) {
      const el = document.getElementById('otp' + i) as HTMLInputElement;
      if (el) el.value = '';
    }
    document.getElementById('otp0')?.focus();
  }

  ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////Now call OTP verification API /////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////////
  verifyOtp() {
    const fullOtp = this.otpValues.join('');
    console.log('Full OTP:', fullOtp);

    this.emailService.verifyOtp(this.emailValidation.value.email!, fullOtp).subscribe({
      next: (res) => {
        console.log(res.status);
        console.log(res.body);

        if (res.body?.message === BackendMessageType.EMAIL_VERIFIED_SUCCESS_MSG) {
          this.toastr.success('OTP verified successfully!', 'Success', {
            timeOut: 4000,
            closeButton: true,
            progressBar: true,
          });

          this.playSound(
            './assets/correct-and-wrong-sound-effect-shorts-wrongsoundeffect-correctsoundeffect_vMcjbs17.mp3'
          );

          this.router.navigate(['mobile']);
        } else if (res.body?.message === BackendMessageType.EMAIL_VARIFICATION_AGAIN) {
          this.toastr.warning('Please verify your email again.');
        } else {
          this.toastr.error('Invalid OTP. Please try again.', 'error', {
            timeOut: 4000,
            closeButton: true,
            progressBar: true,
          });
          this.playSound(
            './assets/correct-and-wrong-sound-effect-shorts-wrongsoundeffect-correctsoundeffect_frhMdbzf.mp3'
          );
        }
      },

      error: (err) => {
        this.toastr.error('Something went wrong. Please try again.', 'error', {
          timeOut: 4000,
          closeButton: true,
          progressBar: true,
        });
        this.playSound(
          './assets/correct-and-wrong-sound-effect-shorts-wrongsoundeffect-correctsoundeffect_frhMdbzf.mp3'
        );
      },
    });
  }
}

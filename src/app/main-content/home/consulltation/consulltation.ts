import { Component } from '@angular/core';
import { HeadlineBtn } from "../../../shared/text/headline-btn/headline-btn";
import { Typografie } from "../../../shared/text/typografie/typografie";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Mail } from '../../../../service/mail';
import { signal } from '@angular/core';
import { FadeUpDirective } from "../../../../directive/fade-up.directive";

@Component({
  selector: 'app-consulltation',
  imports: [HeadlineBtn, Typografie, ReactiveFormsModule, FadeUpDirective],
  templateUrl: './consulltation.html',
  styleUrl: './consulltation.scss',
})
export class Consulltation {
  messageForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    message: new FormControl('', [Validators.required, Validators.minLength(10)]),
    checkbox: new FormControl(false, [Validators.requiredTrue])
  });

  sueccess = signal(false);
  error = signal(false);

  constructor(private mailService: Mail) { }

  onSubmit() {
    this.messageForm.markAllAsTouched();
    if (this.messageForm.valid) {
      this.mailService.sendMail(this.messageForm.value).subscribe({
        next: (response) => {
          this.sueccess.set(true);

          setTimeout(() => this.sueccess.set(false), 5000);
          this.messageForm.reset();
        },
        error: (error) => {
          this.error.set(true);
          console.error('Error sending mail:', error);
          setTimeout(() => this.error.set(false), 5000);
        }
      });

    }
  }
}

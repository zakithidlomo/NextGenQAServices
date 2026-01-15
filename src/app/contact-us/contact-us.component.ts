import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ContactPayload, ContactService } from '../core/contact.service';


@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.css']
})
export class ContactUsComponent {
  loading = false;
  success = false;
  error: string | null = null;

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    postalCode: [''],
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
    consent: [false, Validators.requiredTrue]
  });

  constructor(private fb: FormBuilder, private contact: ContactService) {}

  isInvalid(name: string): boolean {
    const ctrl = this.form.get(name);
    return !!ctrl && ctrl.invalid && ctrl.touched;
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
  
    this.loading = true;
    this.success = false;
    this.error = null;
  
    // --- MOCK SUCCESS RESPONSE ---
    setTimeout(() => {
      this.loading = false;
      this.success = true;
  
      this.form.reset({
        consent: false
      });
    }, 800); // fake delay for UX
  }
  
}

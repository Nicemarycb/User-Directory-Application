import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service';

@Component({
  selector: 'app-registration-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registration-form.component.html',
  styleUrls: ['./registration-form.component.css']
})
export class RegistrationFormComponent {
  registrationForm: FormGroup;
  isSubmitted = false;

  constructor(
    private fb: FormBuilder,
    private userService: UserService
  ) {
    this.registrationForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      address: ['', Validators.required],
      phone: ['', [
        Validators.required,
        Validators.pattern(/^\d{10}$/)
      ]]
    });
  }

  get f() {
    return this.registrationForm.controls;
  }

  onSubmit(): void {
    this.isSubmitted = true;
    
    if (this.registrationForm.valid) {
      const userData = this.registrationForm.value;
      
      // Add user to service
      this.userService.addUser(userData);
      
     
      this.registrationForm.reset();
      this.isSubmitted = false;
      
      // Reset form state
      Object.keys(this.registrationForm.controls).forEach(key => {
        this.registrationForm.get(key)?.setErrors(null);
      });
    }
  }

  onClear(): void {
    this.registrationForm.reset();
    this.isSubmitted = false;
  }
}
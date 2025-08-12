import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-buy-plan',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="buy-plan-container">
      <div class="form-card">
        <h2>Buy Plan</h2>
        <p class="form-subtitle">Fill out the form below to purchase your plan</p>
        
        <form [formGroup]="buyPlanForm" (ngSubmit)="onSubmit()" class="buy-plan-form">
          <div class="form-group">
            <label for="name">Name *</label>
            <input 
              type="text" 
              id="name" 
              formControlName="name" 
              placeholder="Enter your full name"
              class="form-control"
              [class.error]="buyPlanForm.get('name')?.invalid && buyPlanForm.get('name')?.touched"
            >
            <div class="error-message" *ngIf="buyPlanForm.get('name')?.invalid && buyPlanForm.get('name')?.touched">
              Name is required
            </div>
          </div>

          <div class="form-group">
            <label for="simType">SIM Type *</label>
            <select 
              id="simType" 
              formControlName="simType" 
              class="form-control"
              [class.error]="buyPlanForm.get('simType')?.invalid && buyPlanForm.get('simType')?.touched"
            >
              <option value="">Select SIM Type</option>
              <option value="physical">Physical</option>
              <option value="esim">eSIM</option>
            </select>
            <div class="error-message" *ngIf="buyPlanForm.get('simType')?.invalid && buyPlanForm.get('simType')?.touched">
              SIM Type is required
            </div>
          </div>

          <div class="form-group">
            <label for="numberType">Number Type *</label>
            <select 
              id="numberType" 
              formControlName="numberType" 
              class="form-control"
              [class.error]="buyPlanForm.get('numberType')?.invalid && buyPlanForm.get('numberType')?.touched"
            >
              <option value="">Select Number Type</option>
              <option value="new">New Number</option>
              <option value="port">Port Existing</option>
            </select>
            <div class="error-message" *ngIf="buyPlanForm.get('numberType')?.invalid && buyPlanForm.get('numberType')?.touched">
              Number Type is required
            </div>
          </div>

          <div class="form-group">
            <label for="planId">Plan ID *</label>
            <input 
              type="text" 
              id="planId" 
              formControlName="planId" 
              placeholder="Enter Plan ID"
              class="form-control"
              [class.error]="buyPlanForm.get('planId')?.invalid && buyPlanForm.get('planId')?.touched"
            >
            <div class="error-message" *ngIf="buyPlanForm.get('planId')?.invalid && buyPlanForm.get('planId')?.touched">
              Plan ID is required
            </div>
          </div>

          <button 
            type="submit" 
            class="submit-btn"
            [disabled]="buyPlanForm.invalid"
          >
            Buy Plan
          </button>
        </form>

        <div class="form-data-display" *ngIf="formData">
          <h3>Form Data (Stored Locally)</h3>
          <pre>{{ formData | json }}</pre>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .buy-plan-container {
      display: flex;
      justify-content: center;
      align-items: flex-start;
      min-height: 100%;
    }
    
    .form-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      padding: 2rem;
      width: 100%;
      max-width: 500px;
    }
    
    h2 {
      color: #1976d2;
      margin: 0 0 0.5rem 0;
      font-size: 1.8rem;
      font-weight: 600;
    }
    
    .form-subtitle {
      color: #666;
      margin: 0 0 2rem 0;
      font-size: 0.9rem;
    }
    
    .buy-plan-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    
    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    
    label {
      font-weight: 500;
      color: #333;
      font-size: 0.9rem;
    }
    
    .form-control {
      padding: 0.75rem;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.2s ease;
    }
    
    .form-control:focus {
      outline: none;
      border-color: #1976d2;
      box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.1);
    }
    
    .form-control.error {
      border-color: #f44336;
    }
    
    .error-message {
      color: #f44336;
      font-size: 0.8rem;
      margin-top: 0.25rem;
    }
    
    .submit-btn {
      background-color: #1976d2;
      color: white;
      border: none;
      padding: 1rem;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 500;
      cursor: pointer;
      transition: background-color 0.2s ease;
      margin-top: 1rem;
    }
    
    .submit-btn:hover:not(:disabled) {
      background-color: #1565c0;
    }
    
    .submit-btn:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }
    
    .form-data-display {
      margin-top: 2rem;
      padding: 1rem;
      background-color: #f8f9fa;
      border-radius: 8px;
      border: 1px solid #e9ecef;
    }
    
    .form-data-display h3 {
      margin: 0 0 1rem 0;
      color: #333;
      font-size: 1.1rem;
    }
    
    .form-data-display pre {
      background-color: white;
      padding: 1rem;
      border-radius: 4px;
      border: 1px solid #dee2e6;
      overflow-x: auto;
      font-size: 0.8rem;
      margin: 0;
    }
  `]
})
export class BuyPlanComponent {
  buyPlanForm: FormGroup;
  formData: any = null;

  constructor(private fb: FormBuilder) {
    this.buyPlanForm = this.fb.group({
      name: ['', [Validators.required]],
      simType: ['', [Validators.required]],
      numberType: ['', [Validators.required]],
      planId: ['', [Validators.required]]
    });
  }

  onSubmit() {
    if (this.buyPlanForm.valid) {
      // Store form data locally in a variable
      this.formData = this.buyPlanForm.value;
      
      // Log the data to console for verification
      console.log('Form submitted with data:', this.formData);
      
      // You could also store this in localStorage if needed
      // localStorage.setItem('buyPlanData', JSON.stringify(this.formData));
      
      // Show success message (optional)
      alert('Plan purchase form submitted successfully! Check the console for data.');
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.buyPlanForm.controls).forEach(key => {
        const control = this.buyPlanForm.get(key);
        control?.markAsTouched();
      });
    }
  }
}
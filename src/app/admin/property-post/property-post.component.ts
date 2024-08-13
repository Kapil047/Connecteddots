import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-property-post',
  templateUrl: './property-post.component.html',
  styleUrl: './property-post.component.css'
})
export class PropertyPostComponent {
  propertyForm!: FormGroup;
selectedPropertyCategory: string = '';
errorMessages:any = {
  email: [
    { type: 'required', message: 'Email is required' },
    { type: 'email', message: 'Please enter a valid email address' }
  ],
  phone: [
    { type: 'required', message: 'Phone number is required' }
  ]
  // Add more error messages for other form controls as needed
};
  constructor(private fb: FormBuilder, private http: HttpClient) {}
ngOnInit(){

  this.propertyForm = this.fb.group({
    transactionType: ['', Validators.required],
    propertyType: ['', Validators.required],
    propertyCategory: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern('[0-9]{10}')]]
  });
}
selectProperty(category: string) {
  // debugger
  this.selectedPropertyCategory = category;
  this.propertyForm.patchValue({ propertyCategory: category });
  // console.log(this.propertyForm.value)
}

onSubmit() {
  // debugger
  if (this.propertyForm.valid) {
    // this.http.post('https://api.example.com/submit-property', this.propertyForm.value)
    //   .subscribe(
    //     response => {
    //       console.log('Form submitted successfully', response);
    //       // Handle success response
    //     },
    //     error => {
    //       console.error('Error submitting form', error);
    //       // Handle error response
    //     }
    //   );
  } else {
    console.log('Form is invalid');
  }
}
}

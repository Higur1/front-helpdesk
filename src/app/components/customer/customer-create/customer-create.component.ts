import { Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CustomerService } from 'src/app/services/customer.service';

@Component({
  selector: 'app-customer-create',
  templateUrl: './customer-create.component.html',
  styleUrls: ['./customer-create.component.css']
})
export class CustomerCreateComponent {

  email: FormControl = new FormControl('', [Validators.required, Validators.email]);

  constructor(
    private service: CustomerService,
    private toast: ToastrService,
    private router: Router
  ) { }

  create(): void {
    if (this.email.invalid) { return; }
    this.service.invite(this.email.value).subscribe(() => {
      this.toast.success('Invite sent. The customer completes registration from the email link.', 'Invite sent');
      this.router.navigate(['customers']);
    }, ex => this.showError(ex));
  }

  private showError(ex: any): void {
    if (ex.error && ex.error.errors) {
      ex.error.errors.forEach((element: any) => this.toast.error(element.message, 'Error'));
    } else {
      this.toast.error((ex.error && ex.error.message) || 'Unexpected error. Try again.', 'Error');
    }
  }
}

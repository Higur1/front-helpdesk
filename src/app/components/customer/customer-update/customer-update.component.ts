import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Customer } from 'src/app/models/customer';
import { CustomerService } from 'src/app/services/customer.service';

@Component({
  selector: 'app-customer-update',
  templateUrl: './customer-update.component.html',
  styleUrls: ['./customer-update.component.css']
})
export class CustomerUpdateComponent implements OnInit {

  customer: Customer = {
    id: '', name: '', cpf: '', email: '', department: '', phone: '', workplace: '', profiles: []
  };
  name: FormControl = new FormControl('', [Validators.required, Validators.minLength(3)]);
  department: FormControl = new FormControl('', [Validators.required]);
  phone: FormControl = new FormControl('', [Validators.required]);
  workplace: FormControl = new FormControl('', [Validators.required]);

  constructor(
    private service: CustomerService,
    private toast: ToastrService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.customer.id = this.route.snapshot.paramMap.get('id');
    this.findById();
  }

  findById(): void {
    this.service.findById(this.customer.id).subscribe(response => {
      this.customer = response;
      this.name.setValue(response.name);
      this.department.setValue(response.department || '');
      this.phone.setValue(response.phone || '');
      this.workplace.setValue(response.workplace || '');
    }, ex => this.showError(ex));
  }

  get valid(): boolean {
    return this.name.valid && this.department.valid && this.phone.valid && this.workplace.valid;
  }

  update(): void {
    if (!this.valid) { return; }
    const payload: any = {
      id: this.customer.id,
      name: this.name.value,
      department: this.department.value,
      phone: this.phone.value,
      workplace: this.workplace.value
    };
    this.service.update(payload).subscribe(() => {
      this.toast.success('Customer successfully updated', 'Updated');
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

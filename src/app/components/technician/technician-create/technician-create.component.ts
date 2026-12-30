import { Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TechnicianService } from 'src/app/services/technician.service';

@Component({
  selector: 'app-technician-create',
  templateUrl: './technician-create.component.html',
  styleUrls: ['./technician-create.component.css']
})
export class TechnicianCreateComponent {

  name: FormControl = new FormControl('', [Validators.required, Validators.minLength(3)]);
  cpf: FormControl = new FormControl('', [Validators.required, Validators.minLength(11)]);
  email: FormControl = new FormControl('', [Validators.required, Validators.email]);
  password: FormControl = new FormControl('', [Validators.required, Validators.minLength(8)]);
  specialty: FormControl = new FormControl('', [Validators.required]);
  phone: FormControl = new FormControl('', [Validators.required]);
  admin = false;

  constructor(
    private service: TechnicianService,
    private toast: ToastrService,
    private router: Router
  ) { }

  get valid(): boolean {
    return this.name.valid && this.cpf.valid && this.email.valid
      && this.password.valid && this.specialty.valid && this.phone.valid;
  }

  create(): void {
    if (!this.valid) { return; }
    const payload: any = {
      name: this.name.value,
      cpf: this.cpf.value,
      email: this.email.value,
      password: this.password.value,
      specialty: this.specialty.value,
      phone: this.phone.value,
      profiles: this.admin ? [0, 2] : [2]
    };
    this.service.create(payload).subscribe(() => {
      this.toast.success('Technician successfully registered', 'Registered');
      this.router.navigate(['technicians']);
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

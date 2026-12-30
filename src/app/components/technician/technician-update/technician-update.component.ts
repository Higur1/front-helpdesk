import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Technician } from 'src/app/models/technician';
import { TechnicianService } from 'src/app/services/technician.service';

@Component({
  selector: 'app-technician-update',
  templateUrl: './technician-update.component.html',
  styleUrls: ['./technician-update.component.css']
})
export class TechnicianUpdateComponent implements OnInit {

  technician: Technician = {
    id: '', name: '', cpf: '', email: '', specialty: '', phone: '', profiles: []
  };
  name: FormControl = new FormControl('', [Validators.required, Validators.minLength(3)]);
  specialty: FormControl = new FormControl('', [Validators.required]);
  phone: FormControl = new FormControl('', [Validators.required]);
  admin = false;

  constructor(
    private service: TechnicianService,
    private toast: ToastrService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.technician.id = this.route.snapshot.paramMap.get('id');
    this.findById();
  }

  findById(): void {
    this.service.findById(this.technician.id).subscribe(response => {
      this.technician = response;
      this.name.setValue(response.name);
      this.specialty.setValue(response.specialty || '');
      this.phone.setValue(response.phone || '');
      this.admin = (response.profiles || []).includes('ADMIN');
    }, ex => this.showError(ex));
  }

  get valid(): boolean {
    return this.name.valid && this.specialty.valid && this.phone.valid;
  }

  update(): void {
    if (!this.valid) { return; }
    const payload: any = {
      id: this.technician.id,
      name: this.name.value,
      specialty: this.specialty.value,
      phone: this.phone.value,
      profiles: this.admin ? [0, 2] : [2]
    };
    this.service.update(payload).subscribe(() => {
      this.toast.success('Technician successfully updated', 'Updated');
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

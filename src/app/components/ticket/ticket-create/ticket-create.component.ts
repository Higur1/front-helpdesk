import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Customer } from 'src/app/models/customer';
import { AuthService } from 'src/app/services/auth.service';
import { CustomerService } from 'src/app/services/customer.service';
import { TechnicianService } from 'src/app/services/technician.service';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-ticket-create',
  templateUrl: './ticket-create.component.html',
  styleUrls: ['./ticket-create.component.css']
})
export class TicketCreateComponent implements OnInit {

  customers: Customer[] = [];
  technicians: { id: number; name: string }[] = [];
  isStaff = false;
  categories = ['ACCESS', 'HARDWARE', 'SOFTWARE', 'NETWORK', 'OTHER'];

  title: FormControl = new FormControl('', [Validators.required]);
  observation: FormControl = new FormControl('', [Validators.required]);
  priority: FormControl = new FormControl('', [Validators.required]);
  category: FormControl = new FormControl('', [Validators.required]);
  status: FormControl = new FormControl('OPEN', [Validators.required]);
  technician: FormControl = new FormControl('', [Validators.required]);
  customer: FormControl = new FormControl('', [Validators.required]);

  constructor(
    private ticketService: TicketService,
    private customerService: CustomerService,
    private technicianService: TechnicianService,
    private authService: AuthService,
    private toast: ToastrService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.findAllTechnician();
    this.authService.me().subscribe(person => {
      this.isStaff = person.profiles.includes('ADMIN') || person.profiles.includes('TECHNICIAN');
      if (this.isStaff) {
        this.findAllCustomers();
      }
    });
  }

  get valid(): boolean {
    const base = this.title.valid && this.observation.valid && this.priority.valid
      && this.category.valid && this.technician.valid;
    return this.isStaff ? base && this.status.valid && this.customer.valid : base;
  }

  create(): void {
    if (!this.valid) { return; }
    const payload: any = {
      title: this.title.value,
      observation: this.observation.value,
      priority: this.priority.value,
      category: this.category.value,
      status: this.isStaff ? this.status.value : 'OPEN',
      technicianId: this.technician.value
    };
    if (this.isStaff) {
      payload.customerId = this.customer.value;
    }
    this.ticketService.create(payload).subscribe(() => {
      this.toast.success('Ticket successfully registered', 'Registered');
      this.router.navigate(['tickets']);
    }, ex => this.showError(ex));
  }

  findAllCustomers(): void {
    this.customerService.findAll(0, 100).subscribe(response => {
      this.customers = response.content.sort((a, b) => a.name.localeCompare(b.name));
    });
  }

  findAllTechnician(): void {
    this.technicianService.findSummary().subscribe(response => {
      this.technicians = response.sort((a, b) => a.name.localeCompare(b.name));
    });
  }

  private showError(ex: any): void {
    if (ex.error && ex.error.errors) {
      ex.error.errors.forEach((element: any) => this.toast.error(element.message, 'Error'));
    } else {
      this.toast.error((ex.error && ex.error.message) || 'Unexpected error. Try again.', 'Error');
    }
  }
}

import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Customer } from 'src/app/models/customer';
import { Ticket } from 'src/app/models/ticket';
import { AuthService } from 'src/app/services/auth.service';
import { CustomerService } from 'src/app/services/customer.service';
import { TechnicianService } from 'src/app/services/technician.service';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-ticket-update',
  templateUrl: './ticket-update.component.html',
  styleUrls: ['./ticket-update.component.css']
})
export class TicketUpdateComponent implements OnInit {

  customers: Customer[] = [];
  technicians: { id: number; name: string }[] = [];
  isStaff = false;
  categories = ['ACCESS', 'HARDWARE', 'SOFTWARE', 'NETWORK', 'OTHER'];
  ticketId: any;

  title: FormControl = new FormControl('', [Validators.required]);
  observation: FormControl = new FormControl('', [Validators.required]);
  priority: FormControl = new FormControl('', [Validators.required]);
  category: FormControl = new FormControl('', [Validators.required]);
  status: FormControl = new FormControl('', [Validators.required]);
  technician: FormControl = new FormControl('', [Validators.required]);
  customer: FormControl = new FormControl('', [Validators.required]);

  constructor(
    private ticketService: TicketService,
    private customerService: CustomerService,
    private technicianService: TechnicianService,
    private authService: AuthService,
    private toast: ToastrService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.ticketId = this.route.snapshot.paramMap.get('id');
    this.findById();
    this.authService.me().subscribe(person => {
      this.isStaff = person.profiles.includes('ADMIN') || person.profiles.includes('TECHNICIAN');
      if (this.isStaff) {
        this.findAllCustomers();
        this.findAllTechnician();
      }
    });
  }

  findById(): void {
    this.ticketService.findById(this.ticketId).subscribe(response => {
      this.title.setValue(response.title);
      this.observation.setValue(response.observation);
      this.priority.setValue(response.priority);
      this.category.setValue(response.category || '');
      this.status.setValue(response.status);
      this.technician.setValue(response.technicianId);
      this.customer.setValue(response.customerId);
    }, ex => this.showError(ex));
  }

  get valid(): boolean {
    const base = this.title.valid && this.observation.valid;
    return this.isStaff
      ? base && this.priority.valid && this.category.valid && this.status.valid && this.technician.valid && this.customer.valid
      : base;
  }

  update(): void {
    if (!this.valid) { return; }
    if (!this.isStaff) {
      this.ticketService.updateAsCustomer(this.ticketId, {
        title: this.title.value,
        observation: this.observation.value
      }).subscribe(() => {
        this.toast.success('Ticket successfully updated', 'Updated');
        this.router.navigate(['tickets']);
      }, ex => this.showError(ex));
      return;
    }
    const payload: any = {
      id: this.ticketId,
      title: this.title.value,
      observation: this.observation.value,
      priority: this.priority.value,
      category: this.category.value,
      status: this.status.value,
      technicianId: this.technician.value,
      customerId: this.customer.value
    };
    this.ticketService.update(payload).subscribe(() => {
      this.toast.success('Ticket successfully updated', 'Updated');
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

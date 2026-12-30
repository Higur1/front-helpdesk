import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Customer } from 'src/app/models/customer';
import { Technician } from 'src/app/models/technician';
import { Ticket } from 'src/app/models/ticket';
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
  ticket: Ticket = {
    priority: '',
    status: '',
    title: '',
    observation: '',
    customerId: '',
    customerName: '',
    technicianId: '',
    technicianName: ''
  }

  priority: FormControl = new FormControl(null, [Validators.required]);
  status: FormControl = new FormControl(null, [Validators.required]);
  title: FormControl = new FormControl(null, [Validators.required]);
  observation: FormControl = new FormControl(null, [Validators.required]);
  technician: FormControl = new FormControl(null, [Validators.required]);
  customer: FormControl = new FormControl(null, [Validators.required]);

  constructor(
    private ticketService: TicketService,
    private customerService: CustomerService,
    private technicianService: TechnicianService,
    private toastrService: ToastrService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.ticket.id = this.route.snapshot.paramMap.get('id');
    this.findById();
    this.findAllCustomers();
    this.findAllTechnician();
  }

  findById(): void {
    this.ticketService.findById(this.ticket.id).subscribe(response => {
      this.ticket = response;
    }, ex => {
      this.toastrService.error(ex.error.error, 'Error');
    })
  }

  update(): void {
    this.ticketService.update(this.ticket,).subscribe(response => {
      this.toastrService.success('Ticket successfully updated', 'Updated');
      this.router.navigate(['tickets']);
    }, ex => {
      this.toastrService.error(ex.error.error, 'Error');
    })
  }

  fieldValidation(): boolean {
    return this.priority.valid &&
      this.status.valid &&
      this.title.valid &&
      this.observation.valid &&
      this.technician.valid &&
      this.customer.valid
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
}

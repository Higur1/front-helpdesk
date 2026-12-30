import { Component, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { ToastrService } from 'ngx-toastr';
import { Ticket } from 'src/app/models/ticket';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-ticket-list',
  templateUrl: './ticket-list.component.html',
  styleUrls: ['./ticket-list.component.css']
})
export class TicketListComponent implements OnInit {
  items: Ticket[] = [];
  total = 0;
  page = 0;
  size = 10;
  search = '';
  statusFilter = '';
  displayedColumns: string[] = ['title', 'customerName', 'technicianName', 'priority', 'status', 'dueAt', 'actions'];
  private searchTimer: any;

  constructor(private service: TicketService, private toast: ToastrService) { }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.service.findAll(this.page, this.size, this.search).subscribe(response => {
      const content = this.statusFilter
        ? response.content.filter(ticket => ticket.status === this.statusFilter)
        : response.content;
      this.items = content;
      this.total = response.totalElements;
    }, () => {
      this.toast.error('Could not load tickets. Try again.');
    });
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value.trim();
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => {
      this.search = value;
      this.page = 0;
      this.load();
    }, 350);
  }

  onPage(event: PageEvent): void {
    this.page = event.pageIndex;
    this.size = event.pageSize;
    this.load();
  }

  filterByStatus(status: string): void {
    this.statusFilter = this.statusFilter === status ? '' : status;
    this.load();
  }

  priorityClass(priority: string): string {
    return 'badge badge-' + (priority || '').toLowerCase();
  }

  statusClass(status: string): string {
    return 'badge badge-' + (status || '').toLowerCase();
  }

  statusLabel(status: string): string {
    return status === 'PROCEEDING' ? 'In Progress' : status.charAt(0) + status.slice(1).toLowerCase();
  }
}

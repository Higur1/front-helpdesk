import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Ticket } from 'src/app/models/ticket';
import { TicketComment } from 'src/app/models/ticket-comment';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-ticket-read',
  templateUrl: './ticket-read.component.html',
  styleUrls: ['./ticket-read.component.css']
})
export class TicketReadComponent implements OnInit {

  ticket: Ticket | null = null;
  comments: TicketComment[] = [];
  comment: FormControl = new FormControl('', [Validators.required, Validators.maxLength(1000)]);

  constructor(
    private ticketService: TicketService,
    private toast: ToastrService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.findById(id);
    this.findComments(id);
  }

  findById(id: any): void {
    this.ticketService.findById(id).subscribe(response => {
      this.ticket = response;
    }, ex => this.showError(ex));
  }

  findComments(id: any): void {
    this.ticketService.findComments(id).subscribe(response => {
      this.comments = response;
    }, ex => this.showError(ex));
  }

  addComment(): void {
    if (!this.ticket || this.comment.invalid) { return; }
    const text = this.comment.value.trim();
    if (!text) { return; }
    this.ticketService.addComment(this.ticket.id, text).subscribe(created => {
      this.comments = [...this.comments, created];
      this.comment.reset('');
    }, ex => this.showError(ex));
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

  private showError(ex: any): void {
    if (ex.error && ex.error.errors) {
      ex.error.errors.forEach((element: any) => this.toast.error(element.message, 'Error'));
    } else {
      this.toast.error((ex.error && ex.error.message) || 'Unexpected error. Try again.', 'Error');
    }
  }
}

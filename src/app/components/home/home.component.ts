import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { TicketService } from 'src/app/services/ticket.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  name = '';
  open = 0;
  proceeding = 0;
  closed = 0;
  overdue = 0;
  loaded = false;

  constructor(private authService: AuthService, private ticketService: TicketService) { }

  ngOnInit(): void {
    this.authService.me().subscribe(person => this.name = person.name);
    this.ticketService.findAll(0, 100).subscribe(response => {
      const tickets = response.content;
      this.open = tickets.filter(ticket => ticket.status === 'OPEN').length;
      this.proceeding = tickets.filter(ticket => ticket.status === 'PROCEEDING').length;
      this.closed = tickets.filter(ticket => ticket.status === 'CLOSED').length;
      this.overdue = tickets.filter(ticket => ticket.overdue).length;
      this.loaded = true;
    });
  }
}

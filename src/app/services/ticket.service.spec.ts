import { of } from 'rxjs';
import { Ticket } from '../models/ticket';
import { TicketService } from './ticket.service';

describe('TicketService', () => {
  const ticket: Ticket = {
    id: 11,
    priority: 'HIGH',
    status: 'OPEN',
    title: 'Printer not working',
    observation: 'Third floor printer',
    technicianId: 3,
    technicianName: 'Higor Hungria',
    customerId: 7,
    customerName: 'Maria Silva'
  };

  let http: { get: jest.Mock; post: jest.Mock; put: jest.Mock };
  let service: TicketService;

  beforeEach(() => {
    http = {
      get: jest.fn().mockReturnValue(of([])),
      post: jest.fn().mockReturnValue(of(ticket)),
      put: jest.fn().mockReturnValue(of(ticket))
    };
    service = new TicketService(http as any);
  });

  it('lists tickets from the tickets endpoint', () => {
    service.findAll();

    expect(http.get.mock.calls[0][0]).toBe('http://localhost:8080/tickets');
  });

  it('finds a ticket by id', () => {
    service.findById(11);

    expect(http.get).toHaveBeenCalledWith('http://localhost:8080/tickets/11');
  });

  it('creates a ticket posting the payload', () => {
    service.create(ticket);

    expect(http.post).toHaveBeenCalledWith('http://localhost:8080/tickets', ticket);
  });

  it('updates a ticket using its id in the url', () => {
    service.update(ticket);

    expect(http.put).toHaveBeenCalledWith('http://localhost:8080/tickets/11', ticket);
  });
});

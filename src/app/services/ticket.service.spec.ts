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

  let http: { get: jest.Mock; post: jest.Mock; put: jest.Mock; patch: jest.Mock };
  let service: TicketService;

  beforeEach(() => {
    http = {
      get: jest.fn().mockReturnValue(of([])),
      post: jest.fn().mockReturnValue(of(ticket)),
      put: jest.fn().mockReturnValue(of(ticket)),
      patch: jest.fn().mockReturnValue(of(ticket))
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

  it('sends the status filter as a query param when present', () => {
    service.findAll(0, 10, '', 'OPEN');

    const params = http.get.mock.calls[0][1].params;
    expect(params.get('status')).toBe('OPEN');
  });

  it('omits the status filter when not present', () => {
    service.findAll();

    const params = http.get.mock.calls[0][1].params;
    expect(params.has('status')).toBe(false);
  });

  it('lists comments of a ticket', () => {
    service.findComments(11);

    expect(http.get).toHaveBeenCalledWith('http://localhost:8080/tickets/11/comments');
  });

  it('adds a comment posting the text', () => {
    service.addComment(11, 'Working on it');

    expect(http.post).toHaveBeenCalledWith('http://localhost:8080/tickets/11/comments', { text: 'Working on it' });
  });

  it('updates as customer with a patch of title and observation', () => {
    service.updateAsCustomer(11, { title: 'New title', observation: 'More detail' });

    expect(http.patch).toHaveBeenCalledWith('http://localhost:8080/tickets/11', { title: 'New title', observation: 'More detail' });
  });

  it('updates a ticket using its id in the url', () => {
    service.update(ticket);

    expect(http.put).toHaveBeenCalledWith('http://localhost:8080/tickets/11', ticket);
  });
});

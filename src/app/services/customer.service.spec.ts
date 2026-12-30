import { of } from 'rxjs';
import { Customer } from '../models/customer';
import { CustomerService } from './customer.service';

describe('CustomerService', () => {
  const customer: Customer = {
    id: 7,
    name: 'Maria Silva',
    password: '123',
    cpf: '606.884.650-48',
    email: 'maria@email.com',
    profiles: ['CUSTOMER']
  };

  let http: { get: jest.Mock; post: jest.Mock; put: jest.Mock; delete: jest.Mock };
  let service: CustomerService;

  beforeEach(() => {
    http = {
      get: jest.fn().mockReturnValue(of([])),
      post: jest.fn().mockReturnValue(of(customer)),
      put: jest.fn().mockReturnValue(of(customer)),
      delete: jest.fn().mockReturnValue(of(customer))
    };
    service = new CustomerService(http as any);
  });

  it('lists customers from the customers endpoint', () => {
    service.findAll();

    expect(http.get.mock.calls[0][0]).toBe('http://localhost:8080/customers');
  });

  it('creates a customer posting the payload', () => {
    service.create(customer);

    expect(http.post).toHaveBeenCalledWith('http://localhost:8080/customers', customer);
  });

  it('invites a customer posting the email', () => {
    service.invite('maria@email.com');

    expect(http.post).toHaveBeenCalledWith('http://localhost:8080/customers/invites', { email: 'maria@email.com' });
  });

  it('finds a customer by id', () => {
    service.findById(7);

    expect(http.get).toHaveBeenCalledWith('http://localhost:8080/customers/7');
  });

  it('updates a customer using its id in the url', () => {
    service.update(customer);

    expect(http.put).toHaveBeenCalledWith('http://localhost:8080/customers/7', customer);
  });

  it('deletes a customer using its id in the url', () => {
    service.delete(customer);

    expect(http.delete).toHaveBeenCalledWith('http://localhost:8080/customers/7');
  });
});

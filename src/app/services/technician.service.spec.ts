import { of } from 'rxjs';
import { Technician } from '../models/technician';
import { TechnicianService } from './technician.service';

describe('TechnicianService', () => {
  const technician: Technician = {
    id: 3,
    name: 'Higor Hungria',
    password: '123',
    cpf: '606.884.650-48',
    email: 'higor@mail.com',
    profiles: ['TECHNICIAN']
  };

  let http: { get: jest.Mock; post: jest.Mock; put: jest.Mock; delete: jest.Mock };
  let service: TechnicianService;

  beforeEach(() => {
    http = {
      get: jest.fn().mockReturnValue(of([])),
      post: jest.fn().mockReturnValue(of(technician)),
      put: jest.fn().mockReturnValue(of(technician)),
      delete: jest.fn().mockReturnValue(of(technician))
    };
    service = new TechnicianService(http as any);
  });

  it('lists technicians from the technicians endpoint', () => {
    service.findAll();

    expect(http.get.mock.calls[0][0]).toBe('http://localhost:8080/technicians');
  });

  it('creates a technician posting the payload', () => {
    service.create(technician);

    expect(http.post).toHaveBeenCalledWith('http://localhost:8080/technicians', technician);
  });

  it('finds a technician by id', () => {
    service.findById(3);

    expect(http.get).toHaveBeenCalledWith('http://localhost:8080/technicians/3');
  });

  it('updates a technician using its id in the url', () => {
    service.update(technician);

    expect(http.put).toHaveBeenCalledWith('http://localhost:8080/technicians/3', technician);
  });

  it('deletes a technician using its id in the url', () => {
    service.delete(technician);

    expect(http.delete).toHaveBeenCalledWith('http://localhost:8080/technicians/3');
  });
});

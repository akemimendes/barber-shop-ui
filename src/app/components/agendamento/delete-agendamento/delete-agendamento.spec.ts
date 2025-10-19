import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteAgendamento } from './delete-agendamento';

describe('DeleteAgendamento', () => {
  let component: DeleteAgendamento;
  let fixture: ComponentFixture<DeleteAgendamento>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteAgendamento]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteAgendamento);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

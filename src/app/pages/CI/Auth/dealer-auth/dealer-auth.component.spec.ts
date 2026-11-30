import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DealerAuthComponent } from './dealer-auth.component';

describe('DealerAuthComponent', () => {
  let component: DealerAuthComponent;
  let fixture: ComponentFixture<DealerAuthComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DealerAuthComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DealerAuthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

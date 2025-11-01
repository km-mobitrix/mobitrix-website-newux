import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewindexComponent } from './newindex.component';

describe('NewindexComponent', () => {
  let component: NewindexComponent;
  let fixture: ComponentFixture<NewindexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewindexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewindexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

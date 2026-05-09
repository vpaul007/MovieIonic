import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PersondetailPage } from './persondetail.page';

describe('PersondetailPage', () => {
  let component: PersondetailPage;
  let fixture: ComponentFixture<PersondetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PersondetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

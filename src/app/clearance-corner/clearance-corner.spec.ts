import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClearanceCornerComponent } from './clearance-corner';

describe('ClearanceCornerComponent', () => {
  let component: ClearanceCornerComponent;
  let fixture: ComponentFixture<ClearanceCornerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClearanceCornerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ClearanceCornerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

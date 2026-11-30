import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Step3PersonTableInputShow } from './step3-person-table-input-show';

describe('Step3PersonTableInputShow', () => {
  let component: Step3PersonTableInputShow;
  let fixture: ComponentFixture<Step3PersonTableInputShow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Step3PersonTableInputShow],
    }).compileComponents();

    fixture = TestBed.createComponent(Step3PersonTableInputShow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

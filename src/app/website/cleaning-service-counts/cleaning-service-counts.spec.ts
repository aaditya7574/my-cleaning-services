import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CleaningServiceCounts } from './cleaning-service-counts';

describe('CleaningServiceCounts', () => {
  let component: CleaningServiceCounts;
  let fixture: ComponentFixture<CleaningServiceCounts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CleaningServiceCounts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CleaningServiceCounts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

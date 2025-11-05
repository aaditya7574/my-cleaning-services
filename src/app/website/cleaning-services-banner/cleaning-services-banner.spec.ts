import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CleaningServicesBanner } from './cleaning-services-banner';

describe('CleaningServicesBanner', () => {
  let component: CleaningServicesBanner;
  let fixture: ComponentFixture<CleaningServicesBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CleaningServicesBanner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CleaningServicesBanner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiDetectorComponent } from './ai-detector.component';

describe('AiDetectorComponent', () => {
  let component: AiDetectorComponent;
  let fixture: ComponentFixture<AiDetectorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiDetectorComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AiDetectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

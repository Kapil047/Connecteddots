import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadUsingLinkComponent } from './upload-using-link.component';

describe('UploadUsingLinkComponent', () => {
  let component: UploadUsingLinkComponent;
  let fixture: ComponentFixture<UploadUsingLinkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UploadUsingLinkComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UploadUsingLinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

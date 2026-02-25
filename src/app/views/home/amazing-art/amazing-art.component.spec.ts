import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmazingArtComponent } from './amazing-art.component';

describe('AmazingArtComponent', () => {
  let component: AmazingArtComponent;
  let fixture: ComponentFixture<AmazingArtComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AmazingArtComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmazingArtComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

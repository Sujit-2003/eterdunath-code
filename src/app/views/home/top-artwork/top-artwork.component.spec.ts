import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopArtworkComponent } from './top-artwork.component';

describe('TopArtworkComponent', () => {
  let component: TopArtworkComponent;
  let fixture: ComponentFixture<TopArtworkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopArtworkComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopArtworkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

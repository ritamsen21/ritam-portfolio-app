import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('Portfolio', () => {
  it('renders the name and filters selected work', () => {
    const fixture=TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Ritam Sen');
    fixture.componentInstance.filter='Angular';
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.project').length).toBe(3);
  });
});

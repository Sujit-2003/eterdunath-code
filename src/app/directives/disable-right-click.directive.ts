import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appDisableRightClick]', // The selector to use in HTML
  standalone: true
})
export class DisableRightClickDirective {
  @HostListener('contextmenu', ['$event'])
  onRightClick(event: Event): void {
    event.preventDefault(); // Prevents the browser's default context menu from appearing
  }
}
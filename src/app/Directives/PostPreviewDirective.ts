import { Directive, HostListener, ElementRef } from '@angular/core';

@Directive({
  selector: '[appPostHover]',
  standalone: true
})
export class PostPreviewDirective {

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter')
  onEnter() {
    const host = this.el.nativeElement as HTMLElement;
    host.style.background = '#f0f5ff';
    host.style.borderRadius = '8px';
    host.style.padding = '12px';
    host.style.transition = 'all 0.2s ease';
  }

  @HostListener('mouseleave')
  onLeave() {
    const host = this.el.nativeElement as HTMLElement;
    host.style.background = '';
    host.style.borderRadius = '';
    host.style.padding = '';
  }
}
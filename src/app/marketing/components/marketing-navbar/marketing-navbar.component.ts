import { Component, ChangeDetectionStrategy, HostListener, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OrganizationContextService } from '../../../core/services/organization-context.service';
import { AdmissionEnquiryService } from '../../../services/admission-enquiry.service';

interface NavLinkItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

@Component({
  selector: 'tc-marketing-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterModule],
  templateUrl: './marketing-navbar.component.html',
  styleUrl: './marketing-navbar.component.scss'
})
export class MarketingNavbarComponent {
  private readonly orgContext = inject(OrganizationContextService);
  private readonly enquiry = inject(AdmissionEnquiryService);

  readonly scrolled = signal(false);
  readonly mobileOpen = signal(false);

  // Exact navigation items matching Figma reference
  readonly navLinks: NavLinkItem[] = [
    { label: 'Product', href: '#modules', hasDropdown: true },
    { label: 'Solutions', href: '#stakeholders', hasDropdown: true },
    { label: 'For Institutions', href: '#multi-institute', hasDropdown: true },
    { label: 'Resources', href: '#faq', hasDropdown: true },
    { label: 'Pricing', href: '#pricing', hasDropdown: false }
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 20);
  }

  scrollToSection(event: Event, href: string): void {
    event.preventDefault();
    this.closeMobile();
    const id = href.startsWith('#') ? href.slice(1) : href;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${id}`);
    }
  }

  loginRoute(): string[] {
    return this.orgContext.requiresSelection && !this.orgContext.hasLoginTarget()
      ? ['/auth/select-organization']
      : ['/auth/login'];
  }

  openEnquiry(): void {
    this.closeMobile();
    this.enquiry.open();
  }

  toggleMobile(): void {
    this.mobileOpen.update(v => !v);
  }

  closeMobile(): void {
    this.mobileOpen.set(false);
  }
}

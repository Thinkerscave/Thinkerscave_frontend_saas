import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AdmissionEnquiryService } from '../../../services/admission-enquiry.service';

interface FooterLink {
  label: string;
  href?: string;
  routerLink?: string[];
  action?: 'enquiry' | 'demo';
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

@Component({
  selector: 'tc-marketing-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterModule],
  templateUrl: './marketing-footer.component.html',
  styleUrl: './marketing-footer.component.scss'
})
export class MarketingFooterComponent {
  private readonly enquiry = inject(AdmissionEnquiryService);

  readonly currentYear = new Date().getFullYear();

  readonly columns: FooterColumn[] = [
    {
      title: 'Platform Modules',
      links: [
        { label: 'Admissions & CRM', href: '#modules' },
        { label: 'Academics & Timetables', href: '#modules' },
        { label: 'Student SIS Records', href: '#modules' },
        { label: 'Smart Attendance', href: '#modules' },
        { label: 'Fees & Finance', href: '#modules' },
        { label: 'Staff HR & Payroll', href: '#modules' }
      ]
    },
    {
      title: 'Institution Solutions',
      links: [
        { label: 'Multi-Campus Groups', href: '#multi-institute' },
        { label: 'K-12 Schools & Academies', href: '#institution-types' },
        { label: 'Colleges & Higher Ed', href: '#institution-types' },
        { label: 'Coaching & Test Prep', href: '#institution-types' },
        { label: 'Hostel Facilities', href: '#institution-types' },
        { label: 'Stakeholder Solutions', href: '#stakeholders' }
      ]
    },
    {
      title: 'Quick Access',
      links: [
        { label: 'Product Showcase', href: '#showcase' },
        { label: 'Subscription Plans', href: '#pricing' },
        { label: 'Frequently Asked Questions', href: '#faq' },
        { label: 'Request a Demo', href: '#demo-request' },
        { label: 'Student Admission Enquiry', action: 'enquiry' },
        { label: 'Portal Sign In', routerLink: ['/auth/login'] }
      ]
    },
    {
      title: 'Contact & Support',
      links: [
        { label: 'sales@thinkerscave.com', href: 'mailto:sales@thinkerscave.com' },
        { label: 'support@thinkerscave.com', href: 'mailto:support@thinkerscave.com' },
        { label: 'Schedule Architecture Demo', href: '#demo-request' },
        { label: 'Security & Data Privacy', href: '#why-choose' }
      ]
    }
  ];

  readonly socials = [
    { icon: 'pi-linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { icon: 'pi-twitter', label: 'Twitter', href: 'https://twitter.com' },
    { icon: 'pi-youtube', label: 'YouTube', href: 'https://youtube.com' },
    { icon: 'pi-envelope', label: 'Email Sales', href: 'mailto:sales@thinkerscave.com' }
  ];

  handleLinkClick(event: Event, link: FooterLink): void {
    if (link.action === 'enquiry') {
      event.preventDefault();
      this.enquiry.open();
      return;
    }

    if (link.href && link.href.startsWith('#')) {
      event.preventDefault();
      const id = link.href.slice(1);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', `#${id}`);
      }
    }
  }
}

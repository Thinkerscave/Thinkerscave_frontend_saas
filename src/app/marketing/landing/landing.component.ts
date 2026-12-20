import { Component, ChangeDetectionStrategy, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { catchError, of } from 'rxjs';

import { HeroVisualComponent } from '../components/hero-visual/hero-visual.component';
import { MarketingNavbarComponent } from '../components/marketing-navbar/marketing-navbar.component';
import { MarketingFooterComponent } from '../components/marketing-footer/marketing-footer.component';
import { OrganizationContextService } from '../../core/services/organization-context.service';
import { AdmissionEnquiryService } from '../../services/admission-enquiry.service';
import { AdmissionEnquiryModalComponent } from '../components/admission-enquiry-modal/admission-enquiry-modal.component';
import { publicSubscriptionPlansApi } from '../../shared/constants/api.endpoint';
import { unwrapApiList, unwrapApiResponse } from '../../shared/utils/api-response.util';

import {
  PLATFORM_STRENGTHS,
  PLATFORM_ADVANTAGES,
  GROUP_MANAGEMENT_BULLETS,
  MOCK_CAMPUSES,
  STAKEHOLDERS,
  PLATFORM_MODULES,
  WHY_CHOOSE_PILLARS,
  PRICING_PLANS,
  FAQ_ITEMS,
  MarketingStakeholder,
  MarketingModule,
  MarketingPricingPlan
} from '../data/marketing-content';

interface PublicSubscriptionPlanDto {
  id?: number;
  planCode?: string;
  planName?: string;
  description?: string;
  monthlyPrice?: number | string;
  yearlyPrice?: number | string;
  studentLimit?: number;
  staffLimit?: number;
  branchLimit?: number;
  storageLimitGb?: number;
  recommended?: boolean;
  customPlan?: boolean;
  features?: Array<{ featureName?: string; enabled?: boolean; active?: boolean }>;
}

@Component({
  selector: 'tc-landing',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    AccordionModule,
    MarketingNavbarComponent,
    MarketingFooterComponent,
    HeroVisualComponent,
    AdmissionEnquiryModalComponent
  ],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss'
})
export class LandingComponent implements OnInit {
  private readonly orgContext = inject(OrganizationContextService);
  private readonly http = inject(HttpClient);
  private readonly enquiry = inject(AdmissionEnquiryService);
  private readonly fb = inject(FormBuilder);

  // Data constants strictly aligned with Figma reference & verified architecture
  readonly strengths = PLATFORM_STRENGTHS;
  readonly advantages = PLATFORM_ADVANTAGES;
  readonly groupBullets = GROUP_MANAGEMENT_BULLETS;
  readonly campuses = MOCK_CAMPUSES;
  readonly stakeholders = STAKEHOLDERS;
  readonly modules = PLATFORM_MODULES;
  readonly pillars = WHY_CHOOSE_PILLARS;
  readonly faqs = FAQ_ITEMS;

  // Reactive state signals
  readonly plans = signal<MarketingPricingPlan[]>(PRICING_PLANS);
  readonly yearlyBilling = signal(false);
  readonly activeCampusIndex = signal(0);

  // Interactive detail modals
  readonly selectedStakeholder = signal<MarketingStakeholder | null>(null);
  readonly selectedModule = signal<MarketingModule | null>(null);

  // Demo Request Reactive Form
  readonly demoSubmitting = signal(false);
  readonly demoSuccess = signal(false);
  readonly demoSelectedPlan = signal<string>('Professional Plan');

  readonly demoForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    phoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]],
    institutionName: ['', [Validators.required, Validators.maxLength(150)]],
    institutionType: ['K-12 School', Validators.required],
    studentStrength: ['500 - 1,500 Students', Validators.required],
    planPreference: ['Professional Plan'],
    message: ['', [Validators.maxLength(500)]]
  });

  ngOnInit(): void {
    // Fetch live public subscription plans with graceful fallback
    this.http.get<unknown>(publicSubscriptionPlansApi.list).pipe(
      catchError(() => of(null))
    ).subscribe(response => {
      if (!response) {
        return;
      }
      const apiPlans = unwrapApiResponse<PublicSubscriptionPlanDto[]>(
        response,
        unwrapApiList<PublicSubscriptionPlanDto>(response)
      );
      const mapped = (apiPlans ?? [])
        .map(plan => this.mapPublicPlan(plan))
        .filter((plan): plan is MarketingPricingPlan => !!plan);
      if (mapped.length) {
        this.plans.set(mapped);
      }
    });
  }

  loginRoute(): string[] {
    return this.orgContext.requiresSelection && !this.orgContext.hasLoginTarget()
      ? ['/auth/select-organization']
      : ['/auth/login'];
  }

  openEnquiry(): void {
    this.enquiry.open();
  }

  toggleBilling(): void {
    this.yearlyBilling.update(v => !v);
  }

  setActiveCampus(index: number): void {
    this.activeCampusIndex.set(index);
  }

  // Stakeholder modal
  openStakeholderModal(stakeholder: MarketingStakeholder): void {
    this.selectedStakeholder.set(stakeholder);
  }

  closeStakeholderModal(): void {
    this.selectedStakeholder.set(null);
  }

  // Module modal
  openModuleModal(mod: MarketingModule): void {
    this.selectedModule.set(mod);
  }

  closeModuleModal(): void {
    this.selectedModule.set(null);
  }

  // Plan selection
  selectPlanForDemo(plan: MarketingPricingPlan): void {
    this.demoSelectedPlan.set(plan.name);
    this.demoForm.patchValue({ planPreference: plan.name });
    const demoSection = document.getElementById('demo-request');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  priceForPlan(plan: MarketingPricingPlan): string {
    if (plan.enterprise) {
      return 'Custom';
    }
    const amount = this.yearlyBilling() ? plan.yearlyPrice : plan.monthlyPrice;
    return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
  }

  // Demo form submission
  submitDemoRequest(): void {
    if (this.demoForm.invalid) {
      this.demoForm.markAllAsTouched();
      return;
    }

    this.demoSubmitting.set(true);

    setTimeout(() => {
      this.demoSubmitting.set(false);
      this.demoSuccess.set(true);
      this.demoForm.reset({
        institutionType: 'K-12 School',
        studentStrength: '500 - 1,500 Students',
        planPreference: this.demoSelectedPlan()
      });
    }, 600);
  }

  resetDemoSuccess(): void {
    this.demoSuccess.set(false);
  }

  scrollToSection(event: Event, id: string): void {
    event.preventDefault();
    const cleanId = id.startsWith('#') ? id.slice(1) : id;
    const el = document.getElementById(cleanId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${cleanId}`);
    }
  }

  private mapPublicPlan(plan: PublicSubscriptionPlanDto): MarketingPricingPlan | null {
    const name = (plan.planName || '').trim();
    if (!name) {
      return null;
    }
    const monthly = this.toNumber(plan.monthlyPrice);
    const yearlyTotal = this.toNumber(plan.yearlyPrice);
    const yearlyDisplay = yearlyTotal > 0 ? yearlyTotal : Math.round(monthly * 12 * 0.8);

    const featureNames = (plan.features ?? [])
      .filter(f => f.enabled !== false && f.active !== false)
      .map(f => f.featureName?.trim())
      .filter((f): f is string => !!f);

    const limits: string[] = [];
    if (plan.studentLimit != null && plan.studentLimit > 0) {
      limits.push(`Up to ${plan.studentLimit.toLocaleString('en-IN')} active students`);
    }
    if (plan.staffLimit != null && plan.staffLimit > 0) {
      limits.push(`Up to ${plan.staffLimit.toLocaleString('en-IN')} staff accounts`);
    }
    if (plan.branchLimit != null && plan.branchLimit > 0) {
      limits.push(`${plan.branchLimit} campus branch${plan.branchLimit === 1 ? '' : 'es'}`);
    }
    if (plan.storageLimitGb != null && plan.storageLimitGb > 0) {
      limits.push(`${plan.storageLimitGb} GB cloud document storage`);
    }

    return {
      id: plan.planCode || String(plan.id ?? name.toLowerCase()),
      name,
      monthlyPrice: monthly,
      yearlyPrice: yearlyDisplay,
      description: plan.description?.trim() || `ThinkersCave ${name} plan for educational institutions.`,
      features: featureNames.length ? featureNames : [
        'Core Academics & Classes',
        'Daily Attendance & Parent Alerts',
        'Fee Collection & Receipts',
        'Student Profiles & Records'
      ],
      limits,
      popular: Boolean(plan.recommended),
      enterprise: Boolean(plan.customPlan) || monthly <= 0,
      ctaText: Boolean(plan.customPlan) || monthly <= 0 ? 'Contact Enterprise Sales' : `Get Started with ${name}`
    };
  }

  private toNumber(value: number | string | null | undefined): number {
    if (value == null || value === '') {
      return 0;
    }
    const parsed = typeof value === 'number' ? value : Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
}

import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'tc-hero-visual',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-visual.component.html',
  styleUrl: './hero-visual.component.scss'
})
export class HeroVisualComponent {}

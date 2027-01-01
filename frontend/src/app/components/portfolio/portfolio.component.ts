import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CASES } from '../../content/demo-content';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss'
})
export class PortfolioComponent {
  readonly cases = CASES;
}

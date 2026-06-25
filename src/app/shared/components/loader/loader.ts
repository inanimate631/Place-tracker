import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loader',
  standalone: true,
  templateUrl: './loader.html',
  styleUrl: './loader.scss',
})
export class Loader {
  @Input() size: 'sm' | 'lg' = 'sm';
  @Input() text = 'Loading...';
}

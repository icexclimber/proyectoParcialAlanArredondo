import { Component } from '@angular/core';
import { PerroslistComponent } from '../perroslist/perroslist.component';

@Component({
  selector: 'app-home-component',
  standalone: true,
  imports: [ PerroslistComponent],
  templateUrl: './home-component.component.html',
  styleUrl: './home-component.component.css'
})
export class HomeComponentComponent {
}

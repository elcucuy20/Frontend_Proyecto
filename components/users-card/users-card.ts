import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user-card',
  templateUrl: './users-card.html',
  styleUrls: ['./users-card.css']
})
export class UserCardComponent {
  @Input() user: any;
}

import { Component, Input } from "@angular/core";

@Component({
  selector: 'app-card-chart',
  templateUrl: './card-chart.component.html',
  styleUrls: ['./card-chart.component.css']
})
export class CardChartComponent {

  @Input() title: string = '';
  @Input() subtitle: string = '';
  
}

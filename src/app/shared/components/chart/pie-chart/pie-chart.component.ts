import { Component, ViewChild, Input, OnChanges, SimpleChanges } from "@angular/core";
import {
  ApexChart,
  ChartComponent,
  ApexNonAxisChartSeries,
  ApexResponsive,
} from "ng-apexcharts";
import { ChartDTO } from "src/app/core/dtos/chart.dto";

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  responsive: ApexResponsive[];
  labels: Array<string>;
};

@Component({
  selector: 'app-pie-chart',
  templateUrl: './pie-chart.component.html',
  styleUrls: ['./pie-chart.component.css']
})
export class PieChartComponent implements OnChanges {

  @Input() data: Array<ChartDTO> = [];

  @ViewChild("chart") chart!: ChartComponent;
  public chartOptions: Partial<ChartOptions> = <Partial<ChartOptions>>{};

  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] &&
      changes['data']?.previousValue !== changes['data']?.currentValue
    ) {
      this.data = changes['data'].currentValue;

      this.chartOptions = {
        series: this.data.map((item: ChartDTO) => item.total),
        chart: {
          type: "donut"
        },
        labels: this.data.map((item: ChartDTO) => item.name),
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                width: 200
              },
              legend: {
                position: "bottom"
              }
            }
          }
        ]
      };
    }
  }
}

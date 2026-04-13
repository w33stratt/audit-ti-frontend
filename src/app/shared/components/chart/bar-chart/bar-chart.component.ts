import { Component, ViewChild, Input, OnChanges, SimpleChanges } from "@angular/core";
import {
  ApexChart,
  ApexAxisChartSeries,
  ChartComponent,
  ApexDataLabels,
  ApexPlotOptions,
  ApexYAxis,
  ApexLegend,
  ApexGrid,
  ApexTitleSubtitle,
} from "ng-apexcharts";
import { ChartDTO } from "src/app/core/dtos/chart.dto";

type ApexXAxis = {
  type?: "category" | "datetime" | "numeric";
  categories?: any;
  labels?: {
    rotate?: number;
    style?: {
      colors?: string | string[];
      fontSize?: string;
    };
  };
};

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  yaxis: ApexYAxis;
  xaxis: ApexXAxis;
  grid: ApexGrid;
  legend: ApexLegend;
  title: ApexTitleSubtitle;
};

@Component({
  selector: 'app-bar-chart',
  templateUrl: './bar-chart.component.html',
  styleUrls: ['./bar-chart.component.css']
})
export class BarChartComponent implements OnChanges {
  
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
        series: [
          {
            name: "Distributed",
            data: this.data.map((item: ChartDTO) => item.total)
          }
        ],
        chart: {
          height: 144,
          type: "bar"
        },
        dataLabels: {
          enabled: false
        },
        plotOptions: {
          bar: {
            // distributed: true,
            // borderRadius: 10,
            columnWidth: '40%',
          }
        },
        grid: {
          show: false
        },
        xaxis: {
          categories: this.data.map((item: ChartDTO) => this.getFirtString(item.name)),
          labels: {
            rotate: -90,
            style: {
              fontSize: "12px"
            }
          }
        }
      }
    }
  }

  getFirtString(str: string): string {
    if (!Number(str) && str.length > 2) {
      let strArray: Array<string> = str.split(' ');
      strArray = strArray.map((item: string) => item.charAt(0));

      return strArray.join('');
    };
    
    return str;
  }
}

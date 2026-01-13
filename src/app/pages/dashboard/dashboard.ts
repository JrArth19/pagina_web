import { Component } from "@angular/core";
import { DonutChartComponent } from "../../componentes/chart/donut-chart.component";
import { LineChartComponent } from "../../componentes/chart/line-chart.component";
@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [DonutChartComponent, LineChartComponent],
    templateUrl: './dashboard.html',
    styleUrl: './dashboard.css'
})
export class Dashboard {}
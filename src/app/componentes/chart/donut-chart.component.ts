import { Component, AfterViewInit, ViewChild, ElementRef, OnInit } from '@angular/core';
import Chart, { ChartType, ChartOptions } from 'chart.js/auto';

@Component({
    selector: 'app-donut-chart',
    standalone: true,
    templateUrl: './donut-chart.component.html',
    styleUrls: ['./donut-chart.component.css']
})
export class DonutChartComponent implements OnInit {

    public chart: Chart;

    ngOnInit(): void {

        const data = {
            labels: [
                'Red',
                'Blue',
                'Yellow'
            ],
            datasets: [{
                label: 'My First Dataset',
                data: [70, 150, 230],
                backgroundColor: [
                    'rgb(0, 0, 0)',
                    'rgb(46, 185, 125)',
                    'rgb(37, 137, 203)'
                    
                ],
                hoverOffset: 4
            }]
        };

        this.chart = new Chart<'doughnut'>('chart', {
            type: 'doughnut',
            data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '60%',
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });

    }

}

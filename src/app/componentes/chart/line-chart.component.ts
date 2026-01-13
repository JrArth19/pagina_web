import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-line-chart',
  templateUrl: './line-chart.component.html',
  styleUrls: ['./line-chart.component.css'],
})
export class LineChartComponent implements AfterViewInit {

  @ViewChild('chartCanvas')
  canvas!: ElementRef<HTMLCanvasElement>;

  chart!: Chart;

  ngAfterViewInit(): void {

    const ctx = this.canvas.nativeElement.getContext('2d')!;

    const labels = [
      'Lunes', '', '',
      'Martes', '', '',
      'Miércoles', '', '',
      'Jueves', '', '',
      'Viernes', '', '',
      'Sábado', '', '',
      'Domingo', '', ''
    ];

    const data = [
      90, 50, 85,
      55, 60, 59,
      78, 82, 80,
      75, 79, 81,
      58, 54, 56,
      52, 57, 55,
      45, 42, 40
    ];

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          data,
          borderColor: '#2ef2a1',
          tension: 0,
          pointRadius: 0,
          fill: true,
          backgroundColor: (context) => {
            const { ctx, chartArea, scales } = context.chart;
            if (!chartArea) return 'rgba(0,0,0,0)';

            const yScale = scales['y'];
            const lineY = yScale.getPixelForValue(Math.max(...data));
            const shadowHeight = 80;

            const gradient = ctx.createLinearGradient(
              0,
              lineY,
              0,
              lineY + shadowHeight
            );

            gradient.addColorStop(0, 'rgba(46, 242, 161, 0.35)');
            gradient.addColorStop(0.6, 'rgba(46, 242, 161, 0.15)');
            gradient.addColorStop(1, 'rgba(46, 242, 161, 0)');

            return gradient;
          }
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              autoSkip: false,
              maxRotation: 0,
              callback: (value, index) => {
                return labels[index]; // solo muestra Lunes, Martes, etc.
              }
            },
            border: { display: false }
          },
          y: {
            min: 0,
            max: 100,
            grid: { display: false },
            border: { display: false },
            ticks: {
              callback: (value, index, ticks) => {
                const min = ticks[0].value;
                const max = ticks[ticks.length - 1].value;
                return value === min || value === max ? value : '';
              }
            }
          }
        }
      }
    });
  }
}

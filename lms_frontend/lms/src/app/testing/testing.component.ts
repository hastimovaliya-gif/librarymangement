import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface TestResult {
  count: number;
  networkMs: number;
  jsonParseMs: number;
  jsMs: number;
  frontendTotalMs: number;
  backendTimeMs: number;
  time: Date;
}

@Component({
  selector: 'app-testing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testing.component.html',
  styleUrl: './testing.component.css'
})
export class TestingComponent {

  loading = false;
  results: TestResult[] = [];

  loaddata(count: number) {
    this.loading = true;

    const start = performance.now();

    fetch(`http://localhost:5100/api/test?count=${count}`)
      .then(res => res.text()) //  get raw text
      .then(text => {
        const afterNetwork = performance.now();

        const parseStart = performance.now();
        const data = JSON.parse(text); // JSON.parse timing
        const parseEnd = performance.now();

        const end = performance.now();

        const result: TestResult = {
          count,
          networkMs: Math.round(afterNetwork - start),
          jsonParseMs: Math.round(parseEnd - parseStart),
          jsMs: Math.round(end - parseEnd),
          frontendTotalMs: Math.round(end - start),
          backendTimeMs: data.executionTimeMs,
          time: new Date()
        };

        this.results.unshift(result);
      })
      .catch(err => console.error(err))
      .finally(() => {
        this.loading = false;
      });
  }
}

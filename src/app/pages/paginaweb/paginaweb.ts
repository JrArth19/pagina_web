import { Component, OnInit } from "@angular/core";
import { RouterOutlet, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { DataService } from "../../services/data.service";
import { NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-paginaweb',
  standalone: true,
  imports: [
    RouterOutlet,
    MatIconModule,
    CommonModule
  ],
  templateUrl: './paginaweb.html',
  styleUrls: ['./paginaweb.css']
})
export class PaginaWeb implements OnInit {

  pages: any[] = [];

  constructor(
    private router: Router,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    this.dataService.getPages().subscribe(resp => {
      this.pages = resp.pages;
    });
  }

  hasChildRoute(): boolean {
    return this.router.url !== '/paginaweb';
  }
}


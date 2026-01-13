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

  pages: any[] = [
    { id: 1, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Imágenes", imageUrl: "https://picsum.photos/seed/page1/100/100" },
    { id: 2, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Imágenes", imageUrl: "https://picsum.photos/seed/page2/100/100" },
    { id: 3, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Documento", imageUrl: "https://picsum.photos/seed/page3/100/100" },
    { id: 4, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Documento", imageUrl: "https://picsum.photos/seed/page4/100/100" },
    { id: 5, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Videos", imageUrl: "https://picsum.photos/seed/page5/100/100" },
    { id: 6, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Videos", imageUrl: "https://picsum.photos/seed/page6/100/100" },
    { id: 7, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Videos", imageUrl: "https://picsum.photos/seed/page7/100/100" },
    { id: 8, category: "Recursos gráficos", subcategory: "Recursos gráficos", description: "Recursos gráficos que se usarán en páginas que se deberán usar en su momento", date: "15/04/24 - 6:30 hrs.", categoryType: "Videos", imageUrl: "https://picsum.photos/seed/page8/100/100" }
  ];

  constructor(
    private router: Router,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    // Los datos se cargan directamente desde la propiedad pages inicializada arriba
  }

  hasChildRoute(): boolean {
    return this.router.url !== '/paginaweb';
  }
}


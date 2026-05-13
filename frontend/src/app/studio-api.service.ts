import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';

export interface Project {
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface ContactRequest {
  name: string;
  brand: string;
  email: string;
  projectType: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class StudioApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8081/api';

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/projects`).pipe(
      catchError(() => of(this.fallbackProjects))
    );
  }

  getServices(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/services`).pipe(
      catchError(() => of(this.fallbackServices))
    );
  }

  sendContact(request: ContactRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/contact`, request).pipe(
      catchError(() => of({ message: 'Votre brief est pret. Lancez le backend Java pour recevoir les demandes via API.' }))
    );
  }

  private readonly fallbackProjects: Project[] = [
    {
      title: 'Essais bijoux',
      category: 'Detail produit',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1100&q=76',
      description: 'Bijoux poses en gros plan, faciles a retrouver avec une recherche simple type "jewelry photo".'
    },
    {
      title: 'Test fragrance',
      category: 'Produit',
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1100&q=76',
      description: 'Flacon de parfum minimal, parfait pour montrer une integration d image produit.'
    },
    {
      title: 'Coulisses lookbook',
      category: 'Backstage',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=76',
      description: 'Image mode tres classique, proche de ce qu on trouve vite en cherchant "fashion studio".'
    }
  ];

  private readonly fallbackServices = [
    'Direction artistique',
    'Photographie mode et beaute',
    'Packshot luxe',
    'Retouche haut de gamme',
    'Production studio',
    'Contenu social premium'
  ];
}

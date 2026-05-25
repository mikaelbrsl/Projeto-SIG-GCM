import { Injectable, signal, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';

export interface LocalOperacional {
  id?: number;
  nome: string;
  bairro: string;
  tipo: 'posto' | 'setor';
  escala: string;
}

@Injectable({
  providedIn: 'root'
})
export class PostosService {
  private http = inject(HttpClient);

  // CONFIGURAÇÃO: Lembre-se de manter os seus dados REAIS do Supabase aqui
  private supabaseUrl = 'https://yghmyhpsxyranlwoqwmp.supabase.co';
  private supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlnaG15aHBzeHlyYW5sd29xd21wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk2Nzc0OTksImV4cCI6MjA5NTI1MzQ5OX0.ZlX3QvY7u31tt5svp7uIS8YKy4g1ynffO9x1nCjsZrI';

  private apiUrl = `${this.supabaseUrl}/rest/v1/locais_operacionais`;

  private locaisSignal = signal<LocalOperacional[]>([]);
  public locais = this.locaisSignal.asReadonly();

  private getHeaders() {
    return {
      headers: new HttpHeaders({
        'apikey': this.supabaseKey,
        'Authorization': `Bearer ${this.supabaseKey}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      })
    };
  }

  // GET
  async listarLocais(): Promise<void> {
    try {
      const urlComFiltro = `${this.apiUrl}?select=*`;
      const requisicao$ = this.http.get<LocalOperacional[]>(urlComFiltro, this.getHeaders());
      const data = await lastValueFrom(requisicao$);
      if (data) {
        this.locaisSignal.set(data);
      }
    } catch (err) {
      console.error('Erro no GET:', err);
      throw err;
    }
  }

  // POST
  async criarLocal(local: LocalOperacional): Promise<void> {
    try {
      const requisicao$ = this.http.post<LocalOperacional[]>(this.apiUrl, local, this.getHeaders());
      const data = await lastValueFrom(requisicao$);
      if (data && data.length > 0) {
        this.locaisSignal.update(lista => [...lista, data[0]]);
      }
    } catch (err) {
      console.error('Erro no POST:', err);
      throw err;
    }
  }

  // DELETE
  async deletarLocal(id: number): Promise<void> {
    try {
      const urlDelecao = `${this.apiUrl}?id=eq.${id}`;
      const requisicao$ = this.http.delete(urlDelecao, this.getHeaders());
      await lastValueFrom(requisicao$);
      this.locaisSignal.update(lista => lista.filter(item => item.id !== id));
    } catch (err) {
      console.error('Erro no DELETE:', err);
      throw err;
    }
  }
}
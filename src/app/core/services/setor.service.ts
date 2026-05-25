import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Setor } from '../../shared/models/setor.model';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SetorService {
  // Injeção moderna do HttpClient (Angular 14+)
  private http = inject(HttpClient);
  
  // URL da sua API (substitua pela URL real do seu back-end Spring/C#)
  private apiUrl = 'http://localhost:8080/api/setores';

  // 🚦 Nosso estado centralizado usando Signals
  // O sinal é privado para que nenhum componente mude o estado diretamente
  private setoresSignal = signal<Setor[]>([]);

  // Exposição pública do sinal (apenas leitura para os componentes)
  public setores = computed(() => this.setoresSignal());

  constructor() {
    // Ao iniciar o serviço, podemos buscar a lista inicial
    this.listarTodos().subscribe();
  }

  // 🔍 GET - Buscar todos os setores
  listarTodos(): Observable<Setor[]> {
    return this.http.get<Setor[]>(this.apiUrl).pipe(
      tap(lista => {
        // Atualiza o Signal de forma reativa
        this.setoresSignal.set(lista);
      })
    );
  }

  // 📥 POST - Criar um novo setor
  salvar(setor: Setor): Observable<Setor> {
    return this.http.post<Setor>(this.apiUrl, setor).pipe(
      tap(novoSetor => {
        // Atualiza o Signal adicionando o novo item à lista existente
        this.setoresSignal.update(listaAtual => [...listaAtual, novoSetor]);
      })
    );
  }

  // 🗑️ DELETE - Remover um setor pelo ID
  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        // Atualiza o Signal filtrando e removendo o item deletado
        this.setoresSignal.update(listaAtual => listaAtual.filter(s => s.id !== id));
      })
    );
  }
}
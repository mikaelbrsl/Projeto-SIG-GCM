import { Component, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostosService } from './postos.service';

@Component({
  selector: 'app-postos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './postos.html'
})
export class Postos implements OnInit {
  // Injeta o serviço do Supabase
  private postosService = inject(PostosService);

  locais = this.postosService.locais;

  viewAtiva = signal<'menu' | 'criar-posto' | 'criar-setor' | 'listar'>('menu');

  // Controla se o botão está no meio de um processo de salvamento
  salvando = signal<boolean>(false);

  nomeInput = '';
  bairroInput = '';

  ngOnInit() {
    this.carregarDadosDoBanco();
  }

  async carregarDadosDoBanco() {
    try {
      await this.postosService.listarLocais();
    } catch (err) {
      console.error('Não foi possível carregar a listagem inicial.');
    }
  }

  mudarView(view: 'menu' | 'criar-posto' | 'criar-setor' | 'listar') {
    this.nomeInput = '';
    this.bairroInput = '';
    this.viewAtiva.set(view);
    
    if (view === 'listar') {
      this.carregarDadosDoBanco();
    }
  }

  async salvar(tipo: 'posto' | 'setor') {
    if (!this.nomeInput || !this.bairroInput) return;

    this.salvando.set(true);

    const novoLocal = {
      nome: this.nomeInput,
      bairro: this.bairroInput,
      tipo: tipo,
      escala: tipo === 'posto' ? '24/120' : '6h diárias'
    };

    try {
      await this.postosService.criarLocal(novoLocal);
      this.mudarView('listar');
    } catch (err) {
      alert('Erro ao conectar com o Supabase. Verifique a configuração da API!');
    } finally {
      this.salvando.set(false);
    }
  }

  async excluirLocal(id: number | undefined) {
    if (id === undefined) {
      return;
    }

    if (confirm('Tem certeza de que deseja excluir este registro?')) {
      try {
        await this.postosService.deletarLocal(id);
      } catch (err) {
        alert('Erro ao tentar excluir o local no Supabase.');
      }
    }
  }
} 
import { Component, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostosService } from './postos.service'; // Importa o serviço que criamos

@Component({
  selector: 'app-postos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './postos.html'
})
export class Postos implements OnInit {
  // Injeta o serviço do Supabase
  private postosService = inject(PostosService);

  // Expõe o Signal de locais vindo do banco de dados para o HTML usar
  locais = this.postosService.locais;

  viewAtiva = signal<'menu' | 'criar-posto' | 'criar-setor' | 'listar'>('menu');

  // Controla se o botão está no meio de um processo de salvamento
  salvando = signal<boolean>(false);

  nomeInput = '';
  bairroInput = '';

  ngOnInit() {
    // Quando a tela carregar, busca preventivamente os dados existentes no Supabase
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
    
    // Se o usuário clicar no card de listagem, força a atualização dos dados do banco
    if (view === 'listar') {
      this.carregarDadosDoBanco();
    }
  }

  async salvar(tipo: 'posto' | 'setor') {
    if (!this.nomeInput || !this.bairroInput) return;

    // Ativa o estado de carregamento
    this.salvando.set(true);

    const novoLocal = {
      nome: this.nomeInput,
      bairro: this.bairroInput,
      tipo: tipo,
      escala: tipo === 'posto' ? '24/120' : '6h diárias'
    };

    try {
      // Envia os dados assincronamente para o PostgreSQL na nuvem via HttpClient
      await this.postosService.criarLocal(novoLocal);
      
      // Se deu tudo certo, limpa e joga o usuário para ver a lista atualizada
      this.mudarView('listar');
    } catch (err) {
      alert('Erro ao conectar com o Supabase. Verifique a configuração da API!');
    } finally {
      // Garante que o botão volte à cor normal e fique clicável novamente
      this.salvando.set(false);
    }
  }

  // FUNÇÃO DE EXCLUSÃO (Agora posicionada corretamente dentro da classe)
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
} // <-- Todas as funções terminam ANTES desse fechamento final da classe
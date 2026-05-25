import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { SetorService } from '../../core/services/setor.service';
import { Setor } from '../../shared/models/setor.model';

@Component({
  selector: 'app-setores',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './setores.html'
})
export class Setores implements OnInit {
  private fb = inject(FormBuilder);
  // Injetando o nosso serviço reativo
  private setorService = inject(SetorService);

  // Expondo o Signal público do serviço para o template HTML
  public listaSetores = this.setorService.setores;

  setorForm!: FormGroup;

  ngOnInit(): void {
    this.setorForm = this.fb.group({
      nome: ['', [Validators.required]],
      sigla: ['', [Validators.required]],
      responsavel: ['', [Validators.required]]
    });
  }

  salvarSetor(): void {
    if (this.setorForm.valid) {
      const dadosForm: Setor = this.setorForm.value;
      
      this.setorService.salvar(dadosForm).subscribe({
        next: () => {
          this.setorForm.reset();
        },
        error: (err) => console.error('Erro ao salvar setor:', err)
      });
    }
  }

  removerSetor(id: number | undefined): void {
    if (id !== undefined) {
      this.setorService.deletar(id).subscribe({
        error: (err) => console.error('Erro ao deletar setor:', err)
      });
    }
  }
}
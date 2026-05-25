import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router'; // <-- Importamos o Router para navegar de tela

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router); // <-- Injeção moderna do Router

  loginForm!: FormGroup;
  hidePassword = true;

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;

      // 🔐 Validação estrita das credenciais informadas
      if (username === 'admin' && password === 'admin') {
        console.log('Login efetuado com sucesso!');
        
        // Redireciona o usuário para a tela de Setores Administrativos
        this.router.navigate(['/portal']);
      } else {
        // Exibe um alerta simples caso erre (podemos melhorar isso visualmente depois)
        alert('Usuário ou senha incorretos!');
      }

    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProdutoService } from '../produto.service';
import { Produto } from '../produto.model';

@Component({
  selector: 'app-lista-produtos',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './lista-produtos.html',
  styleUrl: './lista-produtos.css',
})
export class ListaProdutos implements OnInit {
  private produtoService = inject(ProdutoService);

  produtos = signal<Produto[]>([]);
  erro = signal('');

  ngOnInit(): void {
    // Chama o serviço, que faz o GET /produtos no backend
    this.produtoService.listarTodos().subscribe({
      next: (lista) => this.produtos.set(lista),
      error: () => this.erro.set('Não foi possível carregar os produtos. O backend está rodando?'),
    });
  }
}

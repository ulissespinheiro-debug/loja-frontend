import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProdutoService } from '../produto.service';
import { Produto } from '../produto.model';

@Component({
  selector: 'app-detalhe-produto',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './detalhe-produto.html',
  styleUrl: './detalhe-produto.css',
})
export class DetalheProduto implements OnInit {
  private route = inject(ActivatedRoute);
  private produtoService = inject(ProdutoService);

  produto = signal<Produto | null>(null);
  erro = signal('');

  ngOnInit(): void {
    // Pega o :id da URL (ex.: /produtos/3 -> 3)
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // Chama o serviço, que faz o GET /produtos/:id no backend
    this.produtoService.buscarPorId(id).subscribe({
      next: (p) => p ? this.produto.set(p) : this.erro.set('Produto não encontrado.'),
      error: () => this.erro.set('Não foi possível carregar o produto. O backend está rodando?'),
    });
  }
}

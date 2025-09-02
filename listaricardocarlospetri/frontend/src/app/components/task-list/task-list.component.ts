import { Component, OnInit } from '@angular/core';
import { TarefaService } from '../../services/tarefa.service';
import { Tarefa } from '../../models/tarefa';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tarefas: Tarefa[] = [];
  novaTarefa: string = '';

  constructor(private tarefaService: TarefaService) {}

  ngOnInit(): void {
    this.carregarTarefas();
  }

  carregarTarefas() {
    this.tarefaService.listar().subscribe(dados => this.tarefas = dados);
  }

  adicionar() {
    if (this.novaTarefa.trim()) {
      this.tarefaService.criar({ descricao: this.novaTarefa, concluida: false })
        .subscribe(() => {
          this.novaTarefa = '';
          this.carregarTarefas();
        });
    }
  }

  atualizar(tarefa: Tarefa) {
    this.tarefaService.atualizar(tarefa.id!, tarefa).subscribe(() => this.carregarTarefas());
  }

  deletar(id: number) {
    this.tarefaService.deletar(id).subscribe(() => this.carregarTarefas());
  }
}
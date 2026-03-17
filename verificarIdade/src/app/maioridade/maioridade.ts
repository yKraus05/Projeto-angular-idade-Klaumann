import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-maioridade',
  imports: [FormsModule, CommonModule],
  templateUrl: './maioridade.html',
  styleUrl: './maioridade.css',
})
export class Maioridade {
  idade:number = 0;
  resultado:string = '';
  verificarIdade() {
    if (this.idade >= 18) {
      this.resultado="Você é maior de idade!"
    }else{
      this.resultado="Você é menor de idade"
    }
  }
}

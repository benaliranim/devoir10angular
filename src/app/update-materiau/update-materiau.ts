import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { materiau } from '../model/materiau.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-materiau',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './update-materiau.html',
  styles: ``
})
export class updatemateriaucomponent implements OnInit {

  @Input()
  materiau!: materiau;

  @Output() 
  materiauUpdated = new EventEmitter<materiau>(); 

  @Input()
  ajout!: boolean;

  ngOnInit(): void {
    console.log("ngOnInit du composant Updatemateriau ", this.materiau);
  }

  savemateriau(){
    this.materiauUpdated.emit(this.materiau); 
  }
}
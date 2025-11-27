import { Component, OnInit } from '@angular/core';
import { materiau } from '../model/materiau.model';
import { meubleService } from '../services/meuble';
import { CommonModule } from '@angular/common';
import { updatemateriaucomponent } from '../update-materiau/update-materiau';

@Component({
  selector: 'app-liste-materiau',
  standalone: true,
  imports: [CommonModule, updatemateriaucomponent],
  templateUrl: './liste-materiau.html',
  styles: ``
})
export class ListeMateriauComponent implements OnInit {

  materiaux!: materiau[];
  updatedMat: materiau = { idmateriau: 0, nommateriau: "" };

  ajout: boolean = true;

  constructor(private meubleService: meubleService) { }

  ngOnInit(): void {
    this.chargerMateriaux();
  }

  materiauUpdated(mat: materiau) {
    if (this.ajout) {
      this.meubleService.ajoutemateriau(mat);
    } else {
      // modification
      const index = this.meubleService.materiaus.findIndex(m => m.idmateriau === mat.idmateriau);
      if (index > -1) {
        this.meubleService.materiaus[index] = mat;
      }
    }

    // reset form
    this.updatedMat = { idmateriau: 0, nommateriau: "" };
    this.ajout = true;
  }

  chargerMateriaux() {
    this.materiaux = this.meubleService.listemateriaus();
    console.log("Matériaux chargés:", this.materiaux);
  }

  updateMat(mat: materiau) {
    this.updatedMat = mat;
    this.ajout = false;
  }
}

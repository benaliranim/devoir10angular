import { Injectable } from '@angular/core';
import { meuble } from '../model/meuble.model';
import { materiau } from '../model/materiau.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class meubleService {
  meubles: meuble[] = [];
  meuble!: meuble;
  materiaus: materiau[] = [];
  meublesRecherche: meuble[] = [];  

  constructor() {

    //  Liste des materiaux disponibles
    this.materiaus = [
      { idmateriau: 1, nommateriau: "Bois" },
      { idmateriau: 2, nommateriau: "Métal" },
      { idmateriau: 3, nommateriau: "Tissu / Cuir" },
      { idmateriau: 4, nommateriau: "Pierre / Marbre" },
      { idmateriau: 5, nommateriau: "Verre" }
    ];

    //  Liste des meubles (✅ email ajouté partout)
    this.meubles = [
      {
        idmeuble: 1,
        nommeuble: "Chaise Scandinave",
        prix: 250,
        description: "Chaise confortable en bois naturel et tissu beige.",
        email: "chaise@furniture.com",
        materiau: { idmateriau: 1, nommateriau: "Bois" }
      },
  
      {
        idmeuble: 2,
        nommeuble: "Canapé en Cuir Noir",
        prix: 2100,
        description: "Canapé 3 places en cuir véritable, design moderne.",
        email: "canape@furniture.com",
        materiau: { idmateriau: 3, nommateriau: "Tissu / Cuir" }
      },
      {
        idmeuble: 3,
        nommeuble: "Bureau en Métal Industriel",
        prix: 590,
        description: "Bureau de style industriel avec structure en métal et plateau en bois brut.",
        email: "bureau@furniture.com",
        materiau: { idmateriau: 2, nommateriau: "Métal" }
      },
      {
        idmeuble: 4,
        nommeuble: "Table Basse en Verre",
        prix: 450,
        description: "Table basse élégante en verre trempé et acier chromé.",
        email: "tablebasse@furniture.com",
        materiau: { idmateriau: 5, nommateriau: "Verre" }
      },
    ];
  }

  //  Retourner tous les meubles
  listemeubles1(): Observable<meuble[]> {
    return of(this.meubles);
  }

  //  Supprimer un meuble
  supprimerProduit(m: meuble) {
    const index = this.meubles.indexOf(m, 0);
    if (index > -1) {
      this.meubles.splice(index, 1);
    }
  }

  listemeubles(): meuble[] {
    return this.meubles;
  }

  //  Ajouter un meuble
  ajoutermeuble(m: meuble) {
    this.meubles.push(m);
  }

  //  Consulter un meuble
  consultermeuble(id: number): meuble {
    this.meuble = this.meubles.find(p => p.idmeuble == id)!;
    return this.meuble;
  }

  //  Mettre à jour un meuble
  updatemeuble(m: meuble) {
    const index = this.meubles.findIndex(e => e.idmeuble === m.idmeuble);
    if (index > -1) {
      this.meubles[index] = m;
    }
  }

  //  Retourner tous les materiaux
  listemateriaus(): materiau[] {
    return this.materiaus;
  }

  //  Consulter un materiau
  consultermateriau(id: number): materiau {
    return this.materiaus.find(cat => cat.idmateriau == id)!;
  }

  //  Rechercher les meubles par materiau
  rechercherParmateriau(idmateriau: number): meuble[] {
    this.meublesRecherche = [];
    this.meubles.forEach(cur => {
      if (idmateriau == cur.materiau?.idmateriau) {
        this.meublesRecherche.push(cur);
      }
    });
    return this.meublesRecherche;
  }
    ajoutemateriau(mat:materiau): void {
    mat.idmateriau = this.materiaus.length + 1;
    this.materiaus.push(mat);
  }
  
}

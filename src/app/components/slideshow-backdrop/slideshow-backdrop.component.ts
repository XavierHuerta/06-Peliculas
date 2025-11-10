import { CUSTOM_ELEMENTS_SCHEMA, Component, Input, OnInit } from '@angular/core';
import { Pelicula } from 'src/app/interfaces/interfaces';
import { CommonModule } from '@angular/common';
import {ModalController } from '@ionic/angular';
import { PipesModule } from 'src/app/pipes/pipes-module';
import { DetalleComponent } from '../detalle/detalle.component';

@Component({
  selector: 'app-slideshow-backdrop',
  templateUrl: './slideshow-backdrop.component.html',
  styleUrls: ['./slideshow-backdrop.component.scss'],
  standalone: true,
  imports: [CommonModule, PipesModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SlideshowBackdropComponent  implements OnInit {
  @Input() peliculas: Pelicula[] = [];


  constructor(
    private modalCtrl: ModalController
  ) { }

  ngOnInit() {}

  async verDetalle(id: number){
    const modal = await this.modalCtrl.create({
      component: DetalleComponent,
      componentProps: {
        id
      }

    })
    modal.present();
  }

}

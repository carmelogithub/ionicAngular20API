import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonHeader, IonItem, IonLabel, IonList, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { Post } from '../models/post.model';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.page.html',
  styleUrls: ['./portfolio.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonLabel, IonItem, IonList,IonCard,IonCardContent,IonCardHeader,IonCardTitle]
})
export class PortfolioPage implements OnInit {

  constructor() { 
    console.log("constructor de portfolio");
  }

  ngOnInit() {
    console.log("init de portfolio");
    this.cargarPosts();
  }

  ngOnDestroy(){
    console.log("destroy de portfolio");
  }

  proyectos = [
{ nombre: 'App1', tecnologia: 'Ionic' },
{ nombre: 'App2', tecnologia: 'Angular' }
];

posts:Post[]=[];

async cargarPosts(){
  const data=await fetch("https://jsonplaceholder.typicode.com/posts");
  const data_json=await data.json();
  this.posts=data_json;
}




//función para consumir la api jsonplacehoder / posts


}

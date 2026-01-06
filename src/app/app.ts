import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  api = "https://rickandmortyapi.com/api";

  cargarPersonajes() {
    fetch(this.api + '/character')
      .then(respuesta => respuesta.json())
      .then(datos => {
        datos.results.forEach((personaje:any)=> {
          this.obtenerTarjetaPersonaje(personaje);})
      })
      .catch((error) => { console.error(error); });
  }

  obtenerTarjetaPersonaje(tarjetaPersonaje: any) {
    let bodyelement = document.getElementById("detallePersonaje");
    console.log(bodyelement)
    bodyelement!.innerHTML += ` 
    <div class="card" style="width 18rem; margin: 10px; color:black;">
        <img src="${tarjetaPersonaje.image}" class="card-img-top" alt="${tarjetaPersonaje.name}" style="height: 200px; object-fit:contain;">
            <div class="card-body">
                <h5 class="card-title">${tarjetaPersonaje.name}</h5>
                <p>
                    Estado: ${tarjetaPersonaje.status}<br>
                    Especie: ${tarjetaPersonaje.species} <br>
                    Género: ${tarjetaPersonaje.gender} <br>
                </p>
            </div>
    </div>
    `;

}}

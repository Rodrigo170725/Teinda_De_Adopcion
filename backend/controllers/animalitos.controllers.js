import { TablaAnimalitos } from "../models/animalitos.models.js";

TablaAnimalitos.create({
   Especie: "perro" ,
   Raza: "chihuhua",
   Nombre: "papi" ,
   Sexo: "macho",
   Edad: 5 ,
   Color: "castaño",
   Salud: "bien",
   Vacunas: 5,
   Esterelizado: "no",
   Tamaño: "pequeño",
   FechaI: "hoy",
   Adopcion: "disponible"
})

export const test = ()=> console.log("Si se esta llamando al controlador correctamente")
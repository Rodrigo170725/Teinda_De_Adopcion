import { TablaAnimalitos } from "../models/animalitos.models";

TablaAnimalitos.creat({
   Especie:perro ,
   Raza:chihuhua,
   Nombre:papi ,
   Sexo:macho,
   Edad:5 ,
   Color: castaño,
   Salud:bien,
   Vacunas:5,
   Esterelizado:no,
   Tamaño:pequeño,
   FechaI:hoy,
   Adopcion: disponible,
})

 const test = ()=> console.long("Si se esta llamando al controlador correctamente")
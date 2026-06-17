import { Schema, model} from "mongoose";

const EsquemaAnimalitos = new Schema({
    Especie:String ,
   Raza:String,
   Nombre:String ,
   Sexo:String,
   Edad:Number ,
   Color: String,
   Salud:String,
   Vacunas:Number,
   Esterelizado:String,
   Tamaño:String,
   FechaI:String,
   Adopcion: String,
})  


export const TablaAnimalitos = new model("Tabla de Animalitos", EsquemaAnimalitos)//Creacion de tabla en BD

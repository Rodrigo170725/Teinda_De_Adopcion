import { schema, Model} from mongoose

const EsquemaAnimalitos = new schema({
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


const TablAlumno = model("Tabla de Animalitos", EsquemaAnimalitos)//Creacion de tabla en BD

import { schema, Model} from mongoose

const EsquemaDueño= new schema({
   Dueño:String,
    Domicilio=String,
    Telefono= Number,
    Fecha=String,
    correo:Float64Array,

}) //Esqueleto o campos de una tabla 


const TablaDueño= model("Tabla de alumnos reprobados", EsquemaDueño)//Creacion de tabla en BD

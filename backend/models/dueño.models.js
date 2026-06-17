import { Schema, model} from "mongoose";

const EsquemaDueño= new Schema({
   Dueño:String,
    Domicilio: String,
    Telefono: Number,
    Fecha: String,
    correo: String

}) //Esqueleto o campos de una tabla 


export const TablaDueño= new model("Tabla de alumnos reprobados", EsquemaDueño)//Creacion de tabla en BD

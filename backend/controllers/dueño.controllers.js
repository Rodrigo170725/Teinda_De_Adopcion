import { TablaDueño } from "../models/dueño.models.js";

TablaDueño.create({
    Dueño: "Panfilo",
    Domicilio: "metro",
    Telefono: 449675998,
    Fecha: "diciembre",
    correo: "Panfilo123@gmail.com"
});

export const test2 = () => console.log("Si se esta llamando al controlador correctamente");
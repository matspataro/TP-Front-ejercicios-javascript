/*** AREA DE UN RECTANGULO ***/

function calcularAreaRectangulo(base, altura) {
    if (base < 0 || altura < 0) {
        return "Los valores ingresados deben ser positivos";
    }
    return base*altura;
}

/*** CONTAR PALABRAS EN UNA CADENA ***/

function contarPalabras(string) {
    let palabras = string.split(" ");
    return palabras.length;
}

/*** CONTAR VOCALES EN UNA CADENA ***/

function contarVocales(string) {
    let contadorVocales = 0;
    let stringNormalizado = string.toLowerCase();
    for (var i = 0; i < string.length; i++) {
        if (stringNormalizado[i] === "a" || stringNormalizado[i] === "e" || 
            stringNormalizado[i] === "i" || stringNormalizado[i] === "o" || 
            stringNormalizado[i] === "u") {
                contadorVocales++;
            };
    }
    return contadorVocales;
}

/*** ENCONTRAR EL PALINDROMO ***/

function esPalindromo(string) {
    let stringNormalizado = string.trim().toLowerCase();
    let stringReverso = "";
    for (var i = stringNormalizado.length - 1; i >= 0; i--) {
        stringReverso += stringNormalizado[i];
    }

    if(stringNormalizado === stringReverso) {
        return `${string} es un palíndromo`;
    } else {
        return `${string} no es un palíndromo`;
    }
}

/*** EDAD PERRO EN AÑOS HUMANOS ***/

function edadCanina() {
    const edadPerro = parseInt(prompt("Ingresá la edad de tu perro:"));
    if (edadPerro < 0 || edadPerro.isNan()) {
        console.log("Los valores ingresados no son válidos");
        return;
    }
    const edadHumana = edadPerro * 7;
    console.log(`Tu perro tiene ${edadHumana} años humanos`);
}

/*** CONVERTIR LA PRIMERA LETRA EN MAYUSCULA ***/

function capitalizarPalabras(string) {
    let palabras = string.split(" ");
    let palabrasCapitalizadas = palabras.map(palabra => 
        palabra.charAt(0).toUpperCase() + palabra.slice(1));
    return palabrasCapitalizadas.join(" ");
}

/*** GENERAR LOS PRIMEROS N NUMEROS DE FIBONACCI ***/

function fibonacci(n) {
    if (n < 0) {
        return "Los valores ingresados deben ser positivos";
    }

    let arrayFibonacci = [0, 1];
    for (let i = 2; i < n; i++) {
        arrayFibonacci.push(arrayFibonacci[i - 1] + arrayFibonacci[i - 2]);
    }
    return arrayFibonacci.slice(0, n);
}

/*** LISTA DE PRODUCTOS ***/

const productos = [
{ id: 1, nombre: 'Laptop', precio: 1200, stock: 15, categoria: 'electrónica' },
{ id: 2, nombre: 'Mouse', precio: 25, stock: 50, categoria: 'electrónica' },
{ id: 3, nombre: 'Teclado', precio: 45, stock: 30, categoria: 'electrónica' },
{ id: 4, nombre: 'Monitor', precio: 300, stock: 20, categoria: 'electrónica' },
{ id: 5, nombre: 'Libro', precio: 15, stock: 100, categoria: 'libros' }
];

function listarProductos() {
    console.log("Productos\n");
    productos.forEach(p => {
        console.log(`Nombre: ${p.nombre} - Precio: ${p.precio}`);
    });
}

function mostrarNombres() {
    console.log("Listado de nombres de los productos\n");
    const arrayNombres = productos.map(p => p.nombre);
    console.log(arrayNombres);
}

function filtrarProductos(categoria, stock) {
    console.log("Listado de productos seleccionados\n");
    const productosFiltrados = productos.filter(
        p => p.categoria === categoria && p.stock > stock
    );

    if (productosFiltrados.length > 0) {
        console.log(productosFiltrados);
    } else {
        console.log("No se encontraron productos con esos criterios.");
    }
}

function encontrarProductoPorId(id) {
    console.log("Producto seleccionado\n");
    
    const producto = productos.find(p => p.id === id);

    if(producto) {
        console.log(producto);
    } else {
        console.log("Ningún producto contiene ese identificador.");
    }
}

function calcularValorInventario() {
    console.log(`Valor total del stock para todos los productos\n`);

    const valorTotal = productos.reduce((acumulador, producto) => {
        return acumulador + (producto.precio * producto.stock);
    }, 0);

    console.log(valorTotal);
}

/*** ESTUDIANTES Y CALIFICACIONES ***/

const estudiantes = [
{ id: 1, nombre: 'Ana', edad: 20, calificaciones: [8, 9, 7, 8] },
{ id: 2, nombre: 'Carlos', edad: 22, calificaciones: [6, 7, 8, 7] },
{ id: 3, nombre: 'María', edad: 21, calificaciones: [9, 9, 8, 10] },
{ id: 4, nombre: 'Juan', edad: 19, calificaciones: [7, 6, 5, 8] }
];

function listarEstudiantes() {
    console.log("Estudiantes\n");
    estudiantes.forEach(e => {
        console.log(`Nombre: ${e.nombre} - Edad: ${e.edad}`);
    });
}

function mostrarNombresYPromedio() {
    console.log("Listado de nombres de los estudiantes y su promedio\n");
    const arrayNombresYPromedio = estudiantes.map(e => {
        const sumaEstudiante = e.calificaciones.reduce((acumulador, calificacion) => {
            return acumulador + calificacion;
        }, 0);
        const promedioEstudiante = sumaEstudiante / e.calificaciones.length;
        return {nombre: e.nombre, promedio: promedioEstudiante}
    });
    console.log(arrayNombresYPromedio);
}

function filtrarEstudiantes(promedio) {
    console.log("Listado de estudiantes seleccionados según promedio\n");
    const estudiantesFiltrados = estudiantes.filter(e => {
        const sumaEstudiante = e.calificaciones.reduce((acumulador, calificacion) => {
            return acumulador + calificacion;
        }, 0);
        const promedioEstudiante = sumaEstudiante / e.calificaciones.length;
        return promedioEstudiante > promedio;
    });

    if (estudiantesFiltrados.length > 0) {
        console.log(estudiantesFiltrados);
    } else {
        console.log("No se encontraron estudiantes que cumplan con el criterio.");
    }
}

function encontrarEstudiantePorNombre(nombre) {
    console.log("Estudiante seleccionado\n");
    
    const estudiante = estudiantes.find(e => e.nombre === nombre);

    if(estudiante) {
        console.log(estudiante);
    } else {
        console.log("Ningún estudiante tiene ese nombre.");
    }
}

function calcularEdadPromedio() {
    console.log(`Edad promedio de los estudiantes\n`);

    const sumaEdades = estudiantes.reduce((acumulador, estudiante) => {
        return acumulador + estudiante.edad;
    }, 0);

    const edadPromedio = sumaEdades/estudiantes.length
    console.log(edadPromedio);
}

/*** PELICULAS ***/

const peliculas = [
{ id: 1, titulo: 'El Padrino', año: 1972, duracion: 175, genero: 'drama', rating: 9.2 },
{ id: 2, titulo: 'Pulp Fiction', año: 1994, duracion: 154, genero: 'crimen', rating: 8.9 },
{ id: 3, titulo: 'El Señor de los Anillos', año: 2001, duracion: 178, genero: 'fantasía', rating: 8.8 },
{ id: 4, titulo: 'Interestelar', año: 2014, duracion: 169, genero: 'ciencia ficción', rating: 8.6 },
{ id: 5, titulo: 'Parásitos', año: 2019, duracion: 132, genero: 'drama', rating: 8.6 }
];

function listarPeliculas() {
    console.log("Peliculas\n");
    peliculas.forEach(p => {
        console.log(`Nombre: ${p.titulo} - Año: ${p.año}`);
    });
}

function mostrarTitulosMayusculas() {
    console.log("LISTADO DE PELICULAS\n");
    const titulosMayusculas = peliculas.map(p => p.titulo.toUpperCase())
    console.log(titulosMayusculas);
}

function filtrarPeliculas(genero, rating) {
    console.log("Listado de películas seleccionadas\n");
    const peliculasFiltradas = peliculas.filter(
        p => p.genero === genero && p.rating > rating
    );

    if (peliculasFiltradas.length > 0) {
        console.log(peliculasFiltradas);
    } else {
        console.log("No se encontraron peliculas que cumplan con el criterio.");
    }
}

function encontrarPeliculasAñoEstreno(añoEstreno) {
    console.log("Pelicula seleccionado\n");
    
    const pelicula = peliculas.find(p => p.año === añoEstreno);

    if(pelicula) {
        console.log(pelicula);
    } else {
        console.log("No se encontró una película con esa fecha de estreno.");
    }
}

function calcularDuracionTotal() {
    console.log(`Tiempo total de todas las películas\n`);

    const sumaDuracionMinutos = peliculas.reduce((acumulador, pelicula) => {
        return acumulador + pelicula.duracion;
    }, 0);

    const horas = Math.floor(sumaDuracionMinutos/60);
    const minutos = sumaDuracionMinutos % 60;
    console.log(`Duración total: ${horas}h ${minutos}min`);
}
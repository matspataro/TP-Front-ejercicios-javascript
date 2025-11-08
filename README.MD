# Funciones en JavaScript — Ejercicios Prácticos

Este repositorio contiene una colección de funciones escritas en **JavaScript** que ejemplifican el uso de estructuras básicas del lenguaje, control de flujo, manejo de arrays, objetos y funciones de orden superior según las indicaciones dadas en la materia Desarrollo de Sistemas Web (Front End) de la Tecnicatura Superior en Desarrollo de Software.

---

## 📘 Contenido

### 1. Funciones Matemáticas y de Texto

#### `calcularAreaRectangulo(base, altura)`
Calcula el área de un rectángulo verificando que los valores sean positivos.

#### `contarPalabras(string)`
Cuenta cuántas palabras hay en una cadena.  

#### `contarVocales(string)`
Cuenta cuántas vocales tiene una cadena de texto.

#### `esPalindromo(string)`
Verifica si una cadena es un palíndromo.

#### `edadCanina()`
Solicita al usuario la edad de su perro mediante `prompt()` y calcula su equivalente en años humanos.  
Incluye validación de entrada.

#### `capitalizarPalabras(string)`
Convierte la primera letra de cada palabra en mayúscula.

#### `fibonacci(n)`
Genera un arreglo con los primeros **n** números de la secuencia de Fibonacci.

---

### 2. Listado de Productos - Estudiantes y Calificaciones - Películas
Pone en práctica funciones de orden superior. En algunos casos se modificaron los requerimientos iniciales para darle mayor flexibilidad a las funciones.

#### Productos
1. forEach: Muestra en consola cada producto con su nombre y precio
2. map: Crea un array con solo los nombres de los productos
3. filter: Obtiene productos según la categoría ingresado y con stock mayor al ingresado
4. find: Encuentra el producto según Id
5. reduce: Calcula el valor total del inventario (precio * stock)

#### Estudiantes y Calificaciones
1. forEach: Muestra nombre y edad de cada estudiante
2. map: Crea array de objetos con nombre y promedio de calificaciones
3. filter: Obtiene estudiantes con promedio mayor al ingresado
4. find: Encuentra estudiantes según el nombre ingresado
5. reduce: Calcula la edad promedio de los estudiantes

#### Películas
1. forEach: Muestra título y año de cada película
2. map: Crea array de títulos en mayúsculas
3. filter: Obtiene películas según el género y con rating mayor al ingresado
4. find: Encuentra película según el año de estreno
5. reduce: Calcula la duración total de todas las películas
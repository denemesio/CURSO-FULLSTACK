Características principales de Node.js
Asincronía
Node.js utiliza un modelo de E/S (entrada y salida) no bloqueante y asíncrono, lo que permite manejar múltiples solicitudes simultáneamente sin bloquear el hilo de ejecución.
Escalabilidad
Su enfoque basado en eventos y su arquitectura sin bloqueo lo hacen ideal para aplicaciones que requieren alta concurrencia y rendimiento.
npm (Node Package Manager)
npm es el administrador de paquetes de Node.js que permite a los desarrolladores instalar, compartir y gestionar las dependencias de sus proyectos de manera sencilla.
Facilidad de aprendizaje
Al utilizar JavaScript tanto en el frontend como en el backend, Node.js simplifica el proceso de aprendizaje y desarrollo para los desarrolladores que ya están familiarizados con este lenguaje de programación.
Ventajas de utilizar Node.js
Algunas ventajas destacadas de utilizar Node.js son:

Eficiencia en el manejo de la memoria
El motor V8 de Google Chrome que utiliza está optimizado para el rendimiento y la eficiencia en el uso de la memoria.


Desarrollo rápido de prototipos
Los desarrolladores pueden construir y prototipar aplicaciones de forma rápida y eficiente gracias a la facilidad de utilizar JavaScript en todo el stack de tecnologías y la amplia variedad de módulos disponibles a través de npm.
Estructura básica de un script en Node.js
Observa el código a continuación. La estructura básica de un archivo de script en Node.js incluye:

Declaración de variables.
Definición de funciones.
Lógica del programa.
Es esencial mantener un código limpio y legible siguiendo las convenciones de nomenclatura y estilo de codificación recomendadas.

// Declaración de variables

const variable = “valor”;



// Definición de funciones

function miFuncion() {

// lógica de la función

}



// Lógica del programa

miFuncion()


De esta manera, hemos modulado el código original separando las variables y las funciones en módulos individuales, lo que mejora su organización y facilita su reutilización en otros archivos.

Pasos para ejecutar un script
La ejecución de scripts en Node.js implica crear archivos JavaScript que contienen el código y luego ejecutarlos utilizando el intérprete de Node.js desde la línea de comandos o terminal.

erificar la instalación: Después de la instalación, abre una terminal (o línea de comandos) y ejecuta los siguientes comandos: a. Para verificar que Node.js se ha instalado correctamente, ejecuta: 2 Esto debería mostrar la versión de Node.js instalada en tu sistema. b. Para verificar que npm (Node Package Manager) se ha instalado correctamente, ejecuta: 3 Esto debería mostrar la versión de npm instalada en tu sistema. Una vez completados estos pasos, Node.js estará instalado en tu sistema y podrás comenzar a desarrollar aplicaciones utilizando Node.js y npm. 2Accesibilidad node -v 3Accesibilidad npm -v



// server.mjs
import { createServer } from 'node:http';

const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World!\n');
});

// starts a simple http server locally on port 3000
server.listen(3000, '127.0.0.1', () => {
  console.log('Listening on 127.0.0.1:3000');
});

// run with `node server.mjs`

Estructura básica de un script en Node.js: La estructura básica de un archivo de script en Node.js incluye: 4 Es esencial mantener un código limpio y legible siguiendo las convenciones de nomenclatura y estilo de codificación recomendadas. Modularizar un script Modularizar un script en Node.js implica dividirlo en módulos más pequeños y especializados para mejorar la organización y reutilización del código. Para lograrlo, se pueden seguir estos pasos: • Identificar funcionalidades independientes: Analiza el código para identificar partes que puedan ser separadas en módulos independientes. • Crear archivos de módulos: Crea archivos separados para cada módulo, con nombres descriptivos que reflejen su funcionalidad. 4Accesibilidad // Declaración de variables const variable = 'valor'; // Definición de funciones function miFuncion() { // lógica de la función } // Lógica del programa miFuncion() 17 • Exportar funciones o variables: Utiliza la palabra clave module.exports para exportar las funciones o variables que deseas hacer disponibles desde otros archivos. • Importar módulos: En el archivo principal o en otros módulos, utiliza la función require() para importar los módulos necesarios. • Utilizar los módulos: Una vez importados, puedes utilizar las funciones y variables exportadas en el archivo principal o en otros módulos según sea necesario. Al modularizar un script, se mejora la legibilidad, mantenibilidad y reutilización del código, lo que facilita su desarrollo y escalabilidad. En el ejemplo del script que hemos creado, la modularización sería esto: • En un archivo llamado variables.js, definimos y exportamos la variable: 5 5Accesibilidad // variables.js const variable = 'valor'; module.exports = variable; 18 • En otro archivo llamado funciones.js, definimos y exportamos la función: 6 • Finalmente, en el archivo principal o en el lugar donde queramos usar estos módulos, importamos y utilizamos los módulos necesarios: 7 6Accesibilidad // funciones.js function miFuncion() { // lógica de la función } module.exports = miFuncion; 7Accesibilidad // archivo.principal.js // Importar variables y funciones const variable = require('./variables'); const miFuncion = require('./funciones'); // Lógica del programa miFuncion(); 19 De esta manera, hemos modulado el código original separando las variables y las funciones en módulos individuales, lo que mejora su organización y facilita su reutilización en otros archivos. ¿Cómo se llama un módulo? Para incluir un módulo en un script de Node.js, se utiliza la función require(). Cuando invocas require() en un script de Node.js, pasas la ruta del módulo que deseas incluir como argumento. La ruta puede ser relativa o absoluta, dependiendo de la ubicación del módulo. Por ejemplo, si deseas incluir un módulo llamado mimodulo.js que está en el mismo directorio que tu script, puedes hacerlo de la siguiente manera: 8 Si el módulo está en un directorio diferente, debes especificar la ruta relativa desde la ubicación actual del script. Por ejemplo: 9 Si el módulo que deseas incluir es un módulo nativo de Node.js, no necesitas especificar la ruta relativa. Por ejemplo: 10 En este caso, http es un módulo nativo de Node.js y no requiere una ruta de archivo. 8Accesibilidad const miModulo = require('./mimodulo'); 9Accesibilidad const miModulo = requize('../otroDirectorio/miModulo'); 10 Accesibilidad const http = require('http'); 20 Ejecución de scripts La ejecución de scripts en Node.js implica crear archivos JavaScript que contienen el código que deseas ejecutar y luego ejecutarlos utilizando el intérprete de Node.js desde la línea de comandos o terminal. Aquí tienes los pasos básicos: 1. Crear el archivo JavaScript: Utiliza un editor de texto o un entorno de desarrollo integrado (IDE) para escribir tu código JavaScript. Guarda el archivo con la extensión .js. Por ejemplo, mi_script.js. 2. Escribir el código: Dentro del archivo .js, escribe el código que deseas ejecutar.  En ese código puedes escribir JavaScript o importar uno o varios módulos Por ejemplo: 11 3. Abrir el terminal: Abre el terminal o la línea de comandos en tu sistema operativo. 4. Navegar a la ubicación del archivo: Utiliza el comando cd para navegar a la ubicación donde guardaste tu archivo JavaScript. Por ejemplo: 12 11 Accesibilidad console.log('iHola, mundo!') 12 Accesibilidad cd ruta/a/la/ubicacion/del/archivo 21 5. Ejecutar el script: Utiliza el comando node seguido del nombre del archivo JavaScript que deseas ejecutar. Por ejemplo: 13 Esto ejecutará el código JavaScript contenido en el archivo mi_script.js utilizando el intérprete de Node.js y mostrará el resultado en el terminal. 13 Accesibilidad node mi_script.js

Mantener el código modular y reutilizable. • Seguir el principio de la separación de intereses (Separation of Concerns). • Escribir funciones pequeñas y enfocadas en una sola tarea. • Utilizar nombres descriptivos para variables, funciones y módulos. • Aplicar el principio de la transparencia referencial (Referential Transparency). • Evitar la redundancia y la duplicación de código. • Recomendaciones de organización y estructura del código: • Separar el código en módulos lógicos y funcionales. • Utilizar patrones de diseño como el patrón MVC (Modelo-VistaControlador) o el patrón Middleware. 23 • Establecer una estructura de directorios coherente y escalable. • Crear archivos de configuración para gestionar variables de entorno y ajustes específicos del entorno de ejecución. • Utilizar comentarios para documentar el código y explicar su funcionalidad. • Implementar pruebas unitarias y pruebas de integración para garantizar la calidad del código y la funcionalidad del proyecto. Adoptar prácticas recomendadas en el desarrollo de aplicaciones en Node.js es fundamental para mejorar la calidad del código, facilitar su mantenimiento y promover la colaboración en equipos de desarrollo. Al seguir estas prácticas, podemos crear aplicaciones más robustas, escalables y fáciles de mantener a lo largo del tiempo. 24


Profundizando en los módulos
Concepto de módulo
Un módulo en Node.js es una unidad de código independiente y autocontenida que encapsula funcionalidades específicas.

Estos módulos pueden contener variables, funciones, clases u otros elementos de código que realizan una tarea particular o implementan una característica específica.

Modular y reutilizable
En Node.js, los módulos permiten organizar el código de una aplicación de manera modular y reutilizable, lo que facilita el mantenimiento y la escalabilidad del proyecto.

Recuerda: cada módulo tiene su propio ámbito, lo que significa que las variables y funciones definidas en un módulo no están disponibles para otros módulos a menos que se exporten.

Organización y colaboración
Los desarrolladores pueden crear módulos en Node.js para organizar su código en partes más pequeñas y manejables, lo que facilita la colaboración y el trabajo en equipo.

Además, Node.js proporciona un sistema de módulos integrado que permite cargar módulos tanto predefinidos como externos en una aplicación.


Resumen
En resumen, el concepto de módulo en Node.js es fundamental para la construcción de aplicaciones escalables y mantenibles, ya que permite dividir el código en unidades lógicas y reutilizables, facilitando el desarrollo y la gestión de proyectos complejos.

Los módulos en Node.js tienen varias características clave que los hacen poderosos y versátiles. Aquí hay una descripción de algunas de estas características:

Encapsulación
Los módulos en Node.js encapsulan el código y los datos relacionados en un solo archivo, lo que permite una mayor organización y modularidad en nuestras aplicaciones.

Reutilización
Los módulos pueden reutilizarse en diferentes partes de una aplicación o incluso en diferentes aplicaciones, lo que promueve la eficiencia y la reutilización del código.



Exportación e importación
En Node.js, utilizamos la función module.exports para exportar funciones, variables u objetos desde un módulo, y la función require() para importarlos en otros módulos.

Ámbito propio
Cada módulo en Node.js tiene su propio ámbito, lo que significa que las variables y funciones declaradas en un módulo no están disponibles en otros módulos a menos que se exporten explícitamente.

Módulos predefinidos y paquetes de terceros
Node.js incluye un conjunto de módulos predefinidos que proporcionan funcionalidades básicas, como el manejo de archivos y el acceso al sistema operativo. Además, podemos instalar y utilizar paquetes de terceros utilizando el gestor de paquetes npm.

Exportar módulosImportar módulos
Cuando creamos un módulo en Node.js, podemos definir variables, funciones u otros elementos que deseamos compartir con otros módulos o archivos en nuestra aplicación. Para hacer que estos elementos sean accesibles desde otros lugares, necesitamos exportarlos utilizando la palabra clave module.exports o exports.

En Node.js, sólo exportamos aquellas variables, funciones u objetos que deseamos hacer disponibles para otros módulos o archivos en nuestra aplicación.

Por ejemplo, en un archivo llamado modulo.js, podríamos tener:

// Definimos una función que queremos exportar

function miFuncion() {

return 'Hola desde mi función";

}

// Exportamos la función para que esté disponible para otros módulos

module.exports = miFuncion;


Exportar módulosImportar módulos
Si queremos usar esta función en otro archivo, podemos importarla utilizando la palabra clave require():

// Importamos la función desde el archivo modulo.js

const funcionExportada = require(“./modulo”);

// Usamos la funcion

console. log(funcionExportada()); // Imprime: Hola desde mi funcion


Sintaxis básica La sintaxis básica para trabajar con módulos en Node.js implica la exportación de funciones, variables u objetos utilizando module.exports y la importación de ellos utilizando la función require(). Esto nos permite organizar nuestro código de manera modular y promover la reutilización y la mantenibilidad en nuestras aplicaciones Node.js. Exportación-Importación de módulos Los módulos en Node.js se exportan e importan para permitir la reutilización y la modularidad del código. Cuando creamos un módulo en Node.js, podemos definir variables, funciones u otros elementos que deseamos compartir con otros módulos o archivos en nuestra aplicación. Para hacer que estos elementos sean accesibles desde otros lugares, necesitamos exportarlos utilizando la palabra clave module.exports o exports. En Node.js, solo exportamos aquellas variables, funciones u objetos que deseamos hacer disponibles para otros módulos o archivos en nuestra aplicación. 7 Por ejemplo, en un archivo llamado modulo.js, podríamos tener: 1 Luego, en otro archivo donde queremos usar esta función, podemos importarla utilizando la palabra clave require: 2 De esta manera, los módulos nos permiten encapsular la funcionalidad en unidades lógicas y reutilizables, lo que facilita el mantenimiento y la escalabilidad de nuestras aplicaciones. 1Accesibilidad // Definimos una función que queremos exportar function miFuncion() { return 'Hola desde mi función'; } // Exportamos la función para que esté disponible para otros módulos module.exports = miFuncion; 2Accesibilidad // Importamos la función desde el archivo 'modulo.js' const funcionExportada = require('./modulo'); // Usamos la funcion console. log(funcionExportada()); // Imprime: Hola desde mi funcion



Módulos predefinidos de Node.js: En este módulo, exploraremos los módulos predefinidos que vienen con Node.js y que proporcionan funcionalidades esenciales para el desarrollo de aplicaciones. Estos módulos están integrados en Node.js y se pueden utilizar directamente en nuestros proyectos sin necesidad de instalación adicional. Comprender estos módulos es fundamental para aprovechar al máximo Node.js y construir aplicaciones eficientes y poderosas. Descripción de los módulos predefinidos • http: Este módulo proporciona un conjunto de herramientas para crear servidores HTTP y manejar solicitudes y respuestas HTTP. Es esencial para construir aplicaciones web y servicios API en Node.js. • fs (file system): El módulo fs proporciona funciones para interactuar con el sistema de archivos del sistema operativo. Permite realizar operaciones como leer y escribir archivos, crear directorios, modificar permisos, entre otros. 10 • path: El módulo path facilita la manipulación y la construcción de rutas de archivos y directorios en un formato de ruta específico del sistema operativo. • os (operating system): Este módulo proporciona información sobre el sistema operativo subyacente, como la arquitectura de la CPU, la memoria libre, la interfaz de red, entre otros. • util: El módulo util proporciona una serie de funciones de utilidad que son útiles para trabajar con objetos, funciones y otros tipos de datos en Node.js. Creación de módulos personalizados: Los módulos personalizados en Node.js son archivos JavaScript que contienen código que puede ser reutilizado en diferentes partes de una aplicación. Estos módulos pueden exportar funciones, variables, objetos u otros tipos de datos para que puedan ser utilizados en otros archivos JavaScript.


Pasos para crear y exportar módulos Los pasos básicos son dos: 1. Definir el Contenido del Módulo: En el archivo del módulo personalizado, definimos las funciones, variables u objetos que deseamos exportar para su uso en otros archivos. Por ejemplo: 3 3Accesibilidad // utilidades.js function sumar(a, b) { return a + b; } function restar(a, b) { return a - b; } // Exportar funciones module.exports.sumar = sumar; module.exports.restar = restar;

Este código es un módulo de Node.js que define dos funciones, sumar y restar, las cuales realizan operaciones matemáticas simples de suma y resta respectivamente. A continuación, te explico cada parte del código que se divide en dos partes: o Definición de las funciones: La función sumar(a, b) toma dos parámetros a y b, y devuelve la suma de ambos. La función restar(a, b) también toma dos parámetros a y b, y devuelve la resta de a menos b. o Exportación de las funciones: Las funciones sumar y restar se exportan utilizando el objeto module.exports. Esto hace que estas funciones estén disponibles para ser utilizadas en otros archivos de Node.js que importen este módulo. 2. Exportar funciones, variables u objetos: Utilizamos el objeto module.exports o la función exports para exportar el contenido del módulo. Esto hace que el contenido esté disponible para ser importado por otros archivos. Por ejemplo: 4 Este código en texto es un script de Node.js llamado app.js, que importa el módulo utilidades.js y utiliza las funciones sumar y restar que proporciona, 4Accesibilidad // app.js const utilidades = require('./utilidades'); console. log(utilidades.sumar(5, 3)); // Output: 8 console. log(utilidades.restar(10, 4)); // Output: 6


Se divide en dos partes: o Importación del módulo: Utiliza la sentencia require('./utilidades') para importar el módulo utilidades.js, que está en el mismo directorio que app.js. La variable utilidades ahora contiene todas las funciones exportadas por el módulo utilidades.js. o Uso de las funciones: ▪ Llama a la función sumar(5, 3) del módulo utilidades y pasa los valores 5 y 3 como argumentos. Esto devuelve 8, que luego se imprime en la consola utilizando console.log(). ▪ Llama a la función restar(10, 4) del módulo utilidades y pasa los valores 10 y 4 como argumentos. Esto devuelve 6, que también se imprime en la consola utilizando console.log().

Pasos para inicializar un proyecto Node.js y manejar las dependencias usando npm: ▪ Inicialización del proyecto: Para comenzar, se debe ejecutar el comando npm init en la línea de comandos en el directorio raíz del proyecto. Esto generará un archivo package.json que contiene metadatos del proyecto, como nombre, versión, descripción, y las dependencias necesarias. ▪ Instalación de dependencias: Una vez inicializado el proyecto, se pueden instalar las dependencias necesarias utilizando el comando npm install <nombre_del_paquete>. Esto descargará e instalará el paquete especificado en el directorio node_modules del proyecto y actualizará el archivo package.json con la información del paquete instalado. ▪ Gestión de dependencias: npm facilita la gestión de dependencias permitiendo instalar, actualizar, eliminar y listar las dependencias de un proyecto. Además, permite especificar la versión exacta o un rango de versiones de cada paquete para garantizar la compatibilidad y estabilidad del proyecto. Ejemplos de instalación y uso de paquetes npm populares: ▪ Instalación de Express: npm install express instalará el framework web Express, que es ampliamente utilizado en aplicaciones web Node.js para el manejo de rutas, middleware, y otros aspectos del servidor. ▪ Instalación de Lodash: npm install lodash instalará la popular biblioteca de utilidades Lodash, que proporciona una amplia gama de funciones de utilidad para manipulación de datos y programación funcional. ▪ Instalación de Axios: npm install axios instalará Axios, una biblioteca HTTP cliente basada en promesas, que se utiliza comúnmente para realizar solicitudes HTTP en aplicaciones Node.js y de navegador. En resumen, la gestión de dependencias con npm es esencial para cualquier proyecto Node.js, ya que facilita la integración de bibliotecas externas, simplifica la gestión de versiones y mejora la eficiencia del desarrollo de software.

Algunos aspectos importantes que considerar incluyen: ▪ Nombrado coherente y significativo: Es importante nombrar los módulos de manera coherente y significativa para que otros desarrolladores puedan entender rápidamente su propósito y función en el proyecto. ▪ División en módulos más pequeños y especializados: En lugar de tener un solo archivo de código grande y complejo, es recomendable dividir la lógica en módulos más pequeños y especializados. Esto facilita la comprensión y la reutilización del código. ▪ Uso de la modularidad y la encapsulación: Aprovechar al máximo el sistema de módulos de Node.js para encapsular la funcionalidad relacionada en módulos separados. Esto ayuda a evitar la contaminación del espacio de nombres y promueve la reutilización del código.
▪ Documentación clara y concisa: Es importante documentar adecuadamente cada módulo, incluyendo una descripción de su propósito, la lista de funciones o métodos disponibles y cualquier otra información relevante. Esto facilita que otros desarrolladores comprendan cómo usar y extender el código. ▪ Seguir convenciones de estilo y estructura: Mantener un estilo de codificación consistente y seguir las convenciones de estructura de directorios comunes en la comunidad de Node.js ayuda a que el código sea más legible y fácil de mantener para todos los miembros del equipo. 18

¿Qué es Express?
Haz clic para ver la respuesta
Express es un marco de aplicación web rápido, flexible y minimalista para Node.js.

Proporciona una serie de características y herramientas para facilitar el desarrollo de aplicaciones web. Se utiliza comúnmente para crear API RESTful, aplicaciones web, y servidores HTTP. Express simplifica la creación de rutas, el manejo de solicitudes y respuestas, y la integración de middleware para funcionalidades adicionales.

Características principales de Express
Algunas de las características principales de Express incluyen:

◄1 2 3 4 ►
Enrutamiento
Express permite definir rutas para manejar diferentes solicitudes HTTP (GET, POST, PUT, DELETE, etc.) y responder de acuerdo a estas solicitudes.
Middleware
Express utiliza un sistema de middleware que permite agregar funciones intermedias para procesar las solicitudes antes de que lleguen a sus controladores finales. Esto proporciona flexibilidad y modularidad en la creación de aplicaciones.
Integración de motores de plantillas
Express facilita la integración de diferentes motores de plantillas, como Handlebars, EJS o Pg, para generar vistas dinámicas en el servidor.
Gestión de errores
Express ofrece herramientas para manejar errores de manera efectiva, lo que ayuda a garantizar la estabilidad y confiabilidad de las aplicaciones web.

Configuración del entorno
Para trabajar con Express, necesitas tener instalado Node.js en tu sistema. Express es un marco de aplicación web para Node.js, por lo que primero debes tener Node.js instalado en tu computadora.

Una vez que tengas Node.js configurado, puedes instalar Express como una dependencia de tu proyecto utilizando npm, que es el administrador de paquetes de Node.js. Esto te permitirá comenzar a desarrollar aplicaciones web utilizando Express para la creación de servidores y el manejo de rutas, entre otras funcionalidades


¿Qué se puede hacer?
Una vez que tienes tu servidor instalado y funcionando correctamente, puedes realizar varias acciones básicas:

Servir contenido estático
Puedes configurar tu servidor para servir archivos estáticos, como HTML, CSS, imágenes y archivos JavaScript. Esto te permite crear páginas web completas y servirlas desde tu servidor.

Manejar solicitudes y respuestas
Puedes escribir rutas en tu servidor para manejar diferentes tipos de solicitudes HTTP, como GET, POST, PUT, DELETE, etc. Por ejemplo, puedes crear una ruta para manejar solicitudes GET a la raíz de tu sitio web y devolver una página de inicio.


Interactuar con una base de datos
Puedes conectar tu servidor a una base de datos para almacenar y recuperar datos. Esto te permite crear aplicaciones web dinámicas que pueden almacenar y mostrar información personalizada para cada usuario.


Implementar lógica de negocio
Puedes escribir lógica de negocio en tu servidor para procesar datos, realizar cálculos y realizar otras operaciones en función de las solicitudes recibidas. Esto te permite crear aplicaciones web complejas y funcionales.

Express es un marco de aplicación web rápido, flexible y minimalista para Node.js.  En este módulo, exploraremos qué es Express, sus características principales y por qué es una opción popular para crear servidores web en Node.js. Concepto Express es un marco de aplicación web para Node.js que proporciona una serie de características y herramientas para facilitar el desarrollo de aplicaciones web. Se utiliza comúnmente para crear API RESTful, aplicaciones web, y servidores HTTP. Express simplifica la creación de rutas, el manejo de solicitudes y respuestas, y la integración de middleware para funcionalidades adicionales. Características principales de Express: Algunas de las características principales de Express incluyen: • Enrutamiento: Express permite definir rutas para manejar diferentes solicitudes HTTP (GET, POST, PUT, DELETE, etc.) y responder de acuerdo a estas solicitudes. • Middleware: Express utiliza un sistema de middleware que permite agregar funciones intermedias para procesar las solicitudes antes de que lleguen a sus controladores finales. Esto proporciona flexibilidad y modularidad en la creación de aplicaciones. • Integración de motores de plantillas: Express facilita la integración de diferentes motores de plantillas, como Handlebars, EJS o Pug, para generar vistas dinámicas en el servidor. 4 • Gestión de errores: Express ofrece herramientas para manejar errores de manera efectiva, lo que ayuda a garantizar la estabilidad y confiabilidad de las aplicaciones web. Ventajas de utilizar Express: Algunas de las ventajas de utilizar Express incluyen: • Simplifica el desarrollo: Express proporciona una API simple y flexible que facilita la creación rápida de aplicaciones web en Node.js. • Escalabilidad: Express es altamente escalable y puede adaptarse fácilmente a proyectos de cualquier tamaño, desde pequeñas aplicaciones hasta grandes sistemas. • Gran comunidad y soporte: Express cuenta con una gran comunidad de desarrolladores y una amplia documentación, lo que facilita el aprendizaje y la resolución de problemas. • Middleware de terceros: Express permite integrar una amplia variedad de middleware de terceros para agregar funcionalidades adicionales a las aplicaciones, como autenticación, compresión, logging, entre otros. En resumen, Express es una herramienta poderosa y versátil para crear servidores web en Node.js, ofreciendo un enfoque simple y eficiente para el desarrollo de aplicaciones web.

Instalación de Express: Una vez instalado Node.js: 1. Crea un nuevo directorio para tu proyecto de Node.js si aún no lo has hecho. 2 Esto creará un nuevo directorio llamado "mi_proyecto_node" en el directorio actual. Luego, puedes navegar a este directorio y comenzar a trabajar en tu proyecto de Node.js. 2. Abre una terminal en el directorio de tu proyecto. Para abrir una terminal en el directorio que has creado para tu proyecto de Node.js, puedes seguir estos pasos: a. Abre el Explorador de archivos (en Windows) o Finder (en macOS). b. Navega hasta el directorio donde has creado tu proyecto de Node.js, utilizando el Explorador de archivos o Finder. c. Haz clic derecho en una zona vacía del directorio mientras mantienes presionada la tecla Shift en Windows o la tecla Option en macOS. 1Accesibilidad node -v 2Accesibilidad mkdir mi_proyecto_node

d. En el menú contextual que aparece, selecciona la opción que dice "Abrir ventana de comandos aquí" en Windows, o "Abrir Terminal aquí" en macOS. Esto abrirá una terminal en el directorio seleccionado, permitiéndote ejecutar comandos de Node.js y npm en el contexto de tu proyecto. 3. Ejecuta el siguiente comando para inicializar tu proyecto Node.js y crear un archivo package.json: 3 Este comando creará un nuevo archivo package.json en el directorio actual. El flag -y es opcional y permite inicializar el package.json con los valores predeterminados sin solicitar ninguna entrada adicional. 4. Una vez que se ha creado el archivo package.json, estás listo para comenzar a trabajar en tu proyecto. Puedes instalar las dependencias necesarias usando npm install y escribir tu código en los archivos JavaScript que desees crear en el directorio del proyecto. En el caso de Express, también se instala Express como una dependencia de tu proyecto con el mismo código de instalación: 4 Esto descargará e instalará el paquete Express en tu proyecto. 5. Ahora puedes comenzar a usar Express en tu proyecto Node.js importándolo en tus archivos de script. Con estos pasos, tendrás tanto Node.js como Express instalados y listos para su uso en tu sistema y proyecto, respectivamente. 3Accesibilidad npm init -y 4Accesibilidad npm install express

Creación de un servidor básico: Una vez que hayas instalado Express en tu proyecto, el siguiente paso sería crear un servidor básico utilizando Express.  Esto implica configurar una instancia de Express, definir las rutas que el servidor debe manejar y especificar cómo responder a las solicitudes entrantes.  Crear un servidor básico te permite comenzar a desarrollar tu aplicación web y establecer una base sobre la cual puedas construir funcionalidades más avanzadas. Pasos para crear un servidor básico Aquí tienes los pasos para crear un servidor básico utilizando Express en Node.js: 1. Importar Express: Comienza instalando Express en tu proyecto si aún no lo has hecho. Luego, importa el módulo de Express en tu archivo de script. 5 2. Crear una instancia de Express: Crea una instancia de la aplicación Express llamando a la función express(). 6 5Accesibilidad const = express require(‘express’); 6Accesibilidad const app = express();

3. Definir una ruta: Define una ruta utilizando el método HTTP deseado (GET, POST, PUT, DELETE, etc.) y especifica la URL de la ruta y una función de devolución de llamada para manejar la solicitud. 7 4. Iniciar el servidor: Utiliza el método listen() para iniciar el servidor y especificar el puerto en el que deseas que el servidor escuche las solicitudes entrantes. 8 Estos son los pasos básicos para crear un servidor utilizando Express en Node.js. Una vez que hayas configurado el servidor de esta manera, podrás ejecutar tu aplicación Node.js y acceder a ella a través de un navegador web u otras herramientas de cliente. 7Accesibilidad app.get('/’, (req, res) => { res.send(‘¡Hola, mundo!’); } 8Accesibilidad const PORT = 3000; app.listen(PORT, () => { console.log('Servidor escuchando en el puerto $(PORT)');

Pruebas del servidor  Después de crear tu servidor básico con Express, puedes probarlo utilizando diferentes herramientas: • Navegador web:  Abre tu navegador web y navega a la URL de tu servidor: o Si estás ejecutando el servidor localmente en tu máquina, la URL será algo como http://localhost:puerto, donde "puerto" es el número de puerto en el que se está ejecutando tu servidor. Por ejemplo, si estás usando el puerto 3000, la URL sería http://localhost:3000.  o Al acceder a esta URL, deberías ver la respuesta que configuraste en tu servidor. • cURL:  cURL es una herramienta de línea de comandos que te permite enviar solicitudes HTTP desde la terminal.  Puedes usar cURL para enviar solicitudes GET, POST, PUT, DELETE, etc., y ver las respuestas. Por ejemplo, para hacer una solicitud GET a tu servidor, puedes ejecutar el siguiente comando en la terminal: 9 Reemplaza "puerto" con el número de puerto en el que se está ejecutando tu servidor. Esto devolverá la respuesta del servidor en la terminal. Estas son algunas de las formas en que puedes probar tu servidor Express después de haberlo creado. Es importante realizar pruebas exhaustivas para asegurarte de que tu servidor esté funcionando correctamente y maneje las solicitudes de manera adecuada. 9Accesibilidad curl http://localhost:puerto

¿Qué se puede hacer? Una vez que tienes tu servidor instalado y funcionando correctamente, puedes realizar varias acciones básicas: • Servir contenido estático: Puedes configurar tu servidor para servir archivos estáticos, como HTML, CSS, imágenes y archivos JavaScript. Esto te permite crear páginas web completas y servirlas desde tu servidor. • Manejar solicitudes y respuestas: Puedes escribir rutas en tu servidor para manejar diferentes tipos de solicitudes HTTP, como GET, POST, PUT, DELETE, etc. Por ejemplo, puedes crear una ruta para manejar solicitudes GET a la raíz de tu sitio web y devolver una página de inicio. • Interactuar con una base de datos: Puedes conectar tu servidor a una base de datos para almacenar y recuperar datos. Esto te permite crear aplicaciones web dinámicas que pueden almacenar y mostrar información personalizada para cada usuario. • Implementar lógica de negocio: Puedes escribir lógica de negocio en tu servidor para procesar datos, realizar cálculos y realizar otras operaciones en función de las solicitudes recibidas. Esto te permite crear aplicaciones web complejas y funcionales. En resumen, una vez que tienes tu servidor instalado y funcionando, puedes comenzar a construir aplicaciones web completas y dinámicas que puedan manejar solicitudes de los clientes, interactuar con bases de datos y proporcionar contenido personalizado según las necesidades de los usuarios. Servir contenido estático Servir contenido estático es una de las formas más simples de utilizar un servidor web. En este enfoque, el servidor simplemente entrega archivos estáticos, como HTML, CSS, JavaScript e imágenes, al navegador web del cliente sin procesamiento adicional. Esto significa que el contenido no cambia dinámicamente según las solicitudes del cliente. Servir contenido estático es común en sitios web básicos, como páginas de información estática, blogs personales o páginas de inicio simples. No requiere configuraciones complejas ni lógica de programación adicional, lo 12 que lo hace ideal para proyectos simples o cuando estás comenzando a aprender sobre desarrollo web. Sin embargo, a medida que tus necesidades de desarrollo web se vuelven más avanzadas y tu aplicación requiere interactividad o contenido dinámico, es posible que necesites explorar otras funcionalidades de los servidores web, como el enrutamiento dinámico, la interacción con bases de datos y la creación de API.

Servir archivos estáticos: Para servir archivos estáticos utilizando Express, primero debes asegurarte de que los archivos estén organizados en una carpeta accesible para el servidor. Luego, puedes utilizar el middleware express.static para indicar a Express dónde encontrar esos archivos estáticos y servirlos cuando se hagan solicitudes a rutas específicas.  Aquí tienes un ejemplo de cómo hacerlo: 1. Necesitas un contenido estático que manejar 2. Organiza tus archivos estáticos: Crea una carpeta en tu proyecto, por ejemplo, llamada public, y coloca tus archivos HTML, CSS, JavaScript e imágenes dentro de esta carpeta. 3. Instala Express (si aún no lo has hecho): Si no has instalado Express en tu proyecto, puedes hacerlo utilizando npm: 10 10 Accesibilidad npm install express

. Crea tu aplicación Express y configura el middleware para servir archivos estáticos:  En tu archivo principal de Node.js, por lo general app.js o index.js, configura Express para servir archivos estáticos desde la carpeta public: 11 11 Accesibilidad const express = require('express'); const app = express(); // Configurar express para server archivos estáticos desde la carpeta public app.use(express,static(‘public’)); // Opcional definir otras rutas o manejar otras solicitudes aqui // Iniciar el servidor const port = 3000; app.listen(port, () => { console. log('Servidor Express escuchando en el puerto $tport)'); });


A continuación, describo cada parte del código: o const express = require('express');:  Esta línea importa el módulo Express en la aplicación Node.js. Express es un marco de aplicación web para Node.js que simplifica el proceso de creación de aplicaciones web. Al requerir el módulo Express, puedes utilizar sus funcionalidades para configurar y manejar el servidor web. o const app = express();:  Aquí se crea una instancia de la aplicación Express. La función express() devuelve un objeto de aplicación de Express que puedes usar para configurar tu servidor web y definir rutas y manejar solicitudes HTTP. o app.use(express.static('public'));:  Esta línea configura Express para servir archivos estáticos desde la carpeta 'public'.  El método express.static es un middleware de Express que toma como argumento el nombre del directorio que contiene los archivos estáticos que deseas servir. Cuando se hace una solicitud a una ruta en la que se encuentran los archivos estáticos, Express buscará esos archivos en la carpeta especificada y los enviará como respuesta al cliente. o const port = 3000;:  Aquí se especifica el número de puerto en el que se ejecutará el servidor. En este caso, el servidor se ejecutará en el puerto 3000. Puedes cambiar este número de puerto si lo deseas. o app.listen(port, () => { ... });:  Esta línea inicia el servidor Express y lo pone en escucha en el puerto especificado. El método app.listen toma como argumentos el número de puerto en el que se ejecutará el servidor y una función de devolución de llamada que se ejecutará una vez que el servidor esté listo para recibir solicitudes. En este caso, la función de devolución de llamada simplemente imprime un mensaje en la consola indicando que el servidor está escuchando en el puerto especificado. 15 5. Accede a tus archivos estáticos en el navegador:  Con la configuración anterior, los archivos dentro de la carpeta public ahora están disponibles para ser servidos por Express.  Por ejemplo, si tienes un archivo index.html dentro de public, puedes acceder a él en tu navegador visitando http://localhost:3000/index.html. Este es un enfoque básico para servir archivos estáticos con Express. Puedes ajustar la configuración según tus necesidades específicas, como cambiar el directorio de archivos estáticos o definir rutas personalizadas para servir diferentes tipos de archivos estáticos.


• Organización del código: Una buena organización del código es esencial para mantener la claridad y la facilidad de mantenimiento en un proyecto Express. Aprenderemos sobre la estructura de directorios recomendada, la modularización del código y el uso de enrutadores para separar las rutas de la aplicación. • Manejo de errores: El manejo adecuado de errores es crucial para garantizar una experiencia de usuario fluida y segura. Exploraremos diferentes 17 enfoques para manejar errores en Express, desde el uso de middleware de manejo de errores hasta la implementación manual de lógica de manejo de errores. • Seguridad: La seguridad es una preocupación importante en cualquier aplicación web. Discutiremos las mejores prácticas para proteger nuestras aplicaciones contra vulnerabilidades comunes, como inyección de SQL, ataques XSS y CSRF. También veremos cómo utilizar middleware de seguridad como Helmet para fortalecer la seguridad de nuestra aplicación. • Rendimiento: Optimizar el rendimiento de una aplicación Express es fundamental para garantizar tiempos de carga rápidos y una buena experiencia de usuario. Analizaremos estrategias para mejorar el rendimiento, como el uso de almacenamiento en caché, la compresión de respuestas y la optimización de consultas a la base de datos. • Pruebas: Las pruebas automatizadas son una parte crucial del desarrollo de software. Presentaremos herramientas y técnicas para realizar pruebas unitarias y de integración en aplicaciones Express, incluyendo el uso de frameworks como Mocha y Chai. Aprenderemos a escribir y ejecutar pruebas para diferentes componentes de la aplicación, asegurando su calidad y estabilidad. 18

Imagina que estás navegando en un sitio web y haces clic en un enlace o envías un formulario. Esa acción genera una solicitud HTTP que se envía al servidor del sitio web. El enrutamiento de solicitudes es el proceso mediante el cual el servidor determina qué hacer con esa solicitud.

Esto implica identificar la URL solicitada y, en función de esa URL y posiblemente otros datos como el método HTTP utilizado (GET, POST, PUT, DELETE, etc.), decidir cómo responder.

Cuando una solicitud llega a nuestro servidor Express, el enrutador de Express examina la URL solicitada y busca una ruta que coincida con esa URL y el método HTTP de la solicitud. Si encuentra una ruta coincidente, ejecuta la función de controlador asociada a esa ruta para manejar la solicitud. De esta manera, las rutas actúan como mapas que dirigen las solicitudes entrantes a las funciones de controlador correspondientes.


Ejemplo
Si estás visitando un blog y haces clic en un enlace para ver un artículo específico, el servidor debe saber cómo manejar esa solicitud para enviar el artículo correcto al navegador.

Esto se logra a través del enrutamiento de solicitudes, donde el servidor mapea la URL solicitada a una función o acción específica que se encarga de devolver el contenido adecuado al cliente.

¿Cómo se definen estas rutas?
Para definir una ruta en Express, utilizamos métodos específicos del objeto de la aplicación, como app.get(), app.post(), app.put() o app.delete(), seguidos de la URL de la ruta y la función de controlador que manejará la solicitud.

Ejemplo
Para manejar una solicitud GET a la URL '/usuarios', podemos definir una ruta de la siguiente manera:

app.get(‘/usuarios’, (req, res) => {

// Lógica para manejar la solicitud GET a la ruta ‘/usuarios’

});

De manera similar, podemos definir rutas para otros métodos HTTP y URL específicas, lo que nos permite modularizar y organizar nuestro código de manera efectiva para manejar diferentes tipos de solicitudes en nuestra aplicación Express.


Middleware en app webMiddleware en Express
En el ámbito de las aplicaciones web, el middleware se refiere a funciones o conjuntos de funciones que se ejecutan en el ciclo de vida de una solicitud HTTP entre el momento en que se recibe la solicitud y el momento en que se envía la respuesta.

Estas funciones pueden realizar diversas tareas, como autenticación de usuarios, registro de solicitudes, manejo de errores, procesamiento de datos y muchas otras tareas intermedias.

Middleware en app webMiddleware en Express
En el contexto de Express, el middleware se refiere a funciones que tienen acceso a los objetos de solicitud (req), respuesta (res) y la siguiente función de middleware en el ciclo de solicitud-respuesta de la aplicación.

Estas funciones pueden ejecutar tareas intermedias, modificar objetos de solicitud y respuesta, finalizar el ciclo de solicitud-respuesta o llamar a la siguiente función de middleware en la pila.

Usos de middleware
◄1 2 3 ►
Tareas en las que puede utilizarse
El middleware en Express se utiliza para una amplia variedad de tareas, como la autenticación de usuarios, el registro de solicitudes, la compresión de respuestas, la validación de datos, la gestión de errores, entre otras.

Puede incorporarse a nivel de aplicación o de ruta, lo que significa que puede aplicarse a todas las solicitudes que pasan por la aplicación o solo a las solicitudes dirigidas a rutas específicas.

Middleware incorporado a Express
Express proporciona una gran cantidad de middleware incorporado que cubre muchas necesidades comunes, como express.json() para el análisis de datos JSON en las solicitudes, express.static() para servir archivos estáticos, y express.urlencoded() para el análisis de datos de formulario codificados en URL.

Además, Express permite la creación de middleware personalizado para adaptarse a requisitos específicos de la aplicación.


Ejemplos de Middleware comunes
Existen varios middlewares comunes que se utilizan en aplicaciones Express para realizar diferentes tareas. Algunos ejemplos incluyen:

Middleware de registro de solicitudes: registra información sobre las solicitudes entrantes, como la URL solicitada, el método HTTP utilizado y la hora de la solicitud.
Middleware de gestión de errores: captura y maneja errores que se producen durante el procesamiento de solicitudes, mostrando mensajes de error adecuados al cliente.
Middleware de autenticación y autorización: verifica la identidad de los usuarios y restringe el acceso a determinadas rutas o recursos de la aplicación en función de los permisos del usuario.
Manejo de solicitudes en Express
Una de las características clave de Express es su sistema de enrutamiento, que nos permite definir rutas para manejar diferentes tipos de solicitudes HTTP.

Cuando una solicitud llega a nuestra aplicación Express, el servidor examina la URL de la solicitud y la compara con las rutas definidas en nuestra aplicación.

Si encuentra una coincidencia, ejecuta el controlador de ruta asociado para procesar la solicitud.

Este controlador de ruta puede realizar diversas acciones, como acceder a los parámetros de la ruta, los parámetros de consulta y el cuerpo de la solicitud, antes de enviar una respuesta adecuada al cliente.

Ejemplo: una aplicación de blog
Para ilustrar cómo Express maneja las solicitudes y las rutas, consideremos un ejemplo simple de una aplicación de blog.

Podríamos definir una ruta GET para recuperar todos los artículos del blog y una ruta POST para agregar un nuevo artículo. En el controlador de ruta GET, podríamos recuperar los artículos del blog de una base de datos y enviarlos como respuesta al cliente. En el controlador de ruta POST, podríamos analizar el cuerpo de la solicitud para extraer los detalles del nuevo artículo y luego agregarlo a la base de datos.

Además de procesar y manipular datos de solicitud, también es importante enviar respuestas HTTP adecuadas a los clientes.

Esto incluye:

establecer los códigos de estado correctos (como 200 OK o 404 Not Found),
agregar encabezados relevantes (como Content-Type o Location) y
enviar datos de respuesta significativos.
En nuestra aplicación de blog, podríamos enviar una respuesta JSON con los artículos del blog en el controlador de ruta GET, y un código de estado 201 Created en el controlador de ruta POST para indicar que el artículo se ha creado correctamente.


En resumen, el manejo de solicitudes en Express es fundamental para construir aplicaciones web robustas y eficientes.

Al comprender cómo Express maneja las solicitudes entrantes y cómo definir y utilizar rutas, podemos crear aplicaciones web dinámicas y receptivas que satisfagan las necesidades de nuestros usuarios.


Ejemplo: una aplicación de blog
Para ilustrar cómo Express maneja las solicitudes y las rutas, consideremos un ejemplo simple de una aplicación de blog.

Podríamos definir una ruta GET para recuperar todos los artículos del blog y una ruta POST para agregar un nuevo artículo. En el controlador de ruta GET, podríamos recuperar los artículos del blog de una base de datos y enviarlos como respuesta al cliente. En el controlador de ruta POST, podríamos analizar el cuerpo de la solicitud para extraer los detalles del nuevo artículo y luego agregarlo a la base de datos.

Además de procesar y manipular datos de solicitud, también es importante enviar respuestas HTTP adecuadas a los clientes.

Esto incluye:

establecer los códigos de estado correctos (como 200 OK o 404 Not Found),
agregar encabezados relevantes (como Content-Type o Location) y
enviar datos de respuesta significativos.
En nuestra aplicación de blog, podríamos enviar una respuesta JSON con los artículos del blog en el controlador de ruta GET, y un código de estado 201 Created en el controlador de ruta POST para indicar que el artículo se ha creado correctamente.


En resumen, el manejo de solicitudes en Express es fundamental para construir aplicaciones web robustas y eficientes.

Al comprender cómo Express maneja las solicitudes entrantes y cómo definir y utilizar rutas, podemos crear aplicaciones web dinámicas y receptivas que satisfagan las necesidades de nuestros usuarios.



¿Cuál es su papel en el enrutamiento de solicitudes HTTP? Las rutas nos permiten definir cómo nuestra aplicación responderá a diferentes tipos de solicitudes HTTP, como GET, POST, PUT o DELETE, en diferentes URL. Cuando una solicitud llega a nuestro servidor Express, el enrutador de Express examina la URL solicitada y busca una ruta que coincida con esa URL y el método HTTP de la solicitud. Si encuentra una ruta coincidente, ejecuta la función de controlador asociada a esa ruta para manejar la solicitud. De esta manera, las rutas actúan como mapas que dirigen las solicitudes entrantes a las funciones de controlador correspondientes.

Cómo se definen esas rutas? Para definir una ruta en Express, utilizamos métodos específicos del objeto de la aplicación, como app.get(), app.post(), app.put() o app.delete(), seguidos de la URL de la ruta y la función de controlador que manejará la solicitud. Por ejemplo, para manejar una solicitud GET a la URL '/usuarios', podemos definir una ruta de la siguiente manera: 1 De manera similar, podemos definir rutas para otros métodos HTTP y URLs específicas, lo que nos permite modularizar y organizar nuestro código de manera efectiva para manejar diferentes tipos de solicitudes en nuestra aplicación Express. 1Accesibilidad app.get(‘/usuarios’, (req, res) => { // Lógica para manejar la solicitud GET a la ruta ‘/usuarios’ });

Concepto de Middleware El middleware, en el contexto del desarrollo de software, es un término que se refiere a un software que actúa como un puente entre diferentes sistemas o aplicaciones. Esencialmente, el middleware facilita la comunicación y la interacción entre diferentes componentes de software que de otra manera podrían tener dificultades para conectarse directamente. En el ámbito de las aplicaciones web, el middleware es un concepto fundamental en el manejo de solicitudes HTTP. En este contexto, el middleware se refiere a funciones o conjuntos de funciones que se ejecutan en el ciclo de vida de una solicitud HTTP entre el momento en que se recibe la solicitud y el momento en que se envía la respuesta. Estas funciones pueden realizar diversas tareas, como autenticación de usuarios, registro de solicitudes, manejo de errores, procesamiento de datos y muchas otras tareas intermedias. En resumen, el middleware en el desarrollo de software actúa como un "intermediario" entre diferentes componentes o capas de un sistema, 7 facilitando la comunicación y la integración entre ellos. En el contexto de las aplicaciones web, el middleware desempeña un papel crucial en el procesamiento de solicitudes HTTP, permitiendo la ejecución de tareas adicionales antes de que una solicitud sea manejada por el enrutador principal o el controlador correspondiente. Middleware en Express. En el contexto de Express, el middleware se refiere a funciones que tienen acceso a los objetos de solicitud (req), respuesta (res) y la siguiente función de middleware en el ciclo de solicitud-respuesta de la aplicación. Estas funciones pueden ejecutar tareas intermedias, modificar objetos de solicitud y respuesta, finalizar el ciclo de solicitud-respuesta o llamar a la siguiente función de middleware en la pila. El middleware en Express se utiliza para una amplia variedad de tareas, como la autenticación de usuarios, el registro de solicitudes, la compresión de respuestas, la validación de datos, la gestión de errores, entre otras. Puede ser incorporado a nivel de aplicación o de ruta, lo que significa que puede aplicarse a todas las solicitudes que pasan por la aplicación o solo a las solicitudes dirigidas a rutas específicas. Express proporciona una gran cantidad de middleware incorporado que cubre muchas necesidades comunes, como express.json() para el análisis de datos JSON en las solicitudes, express.static() para servir archivos estáticos, y express.urlencoded() para el análisis de datos de formulario codificados en URL. Además, Express permite la creación de middleware personalizado para adaptarse a requisitos específicos de la aplicación.

Ejemplos de Middleware comunes Existen varios middlewares comunes que se utilizan en aplicaciones Express para realizar diferentes tareas. Algunos ejemplos incluyen: • Middleware de registro de solicitudes: Registra información sobre las solicitudes entrantes, como la URL solicitada, el método HTTP utilizado y la hora de la solicitud. • Middleware de gestión de errores: Captura y maneja errores que se producen durante el procesamiento de solicitudes, mostrando mensajes de error adecuados al cliente. 8 • Middleware de autenticación y autorización: Verifica la identidad de los usuarios y restringe el acceso a determinadas rutas o recursos de la aplicación en función de los permisos del usuario.

Cómo escribir y utilizar Middleware personalizado en Express. Para escribir y utilizar middleware personalizado en Express, sigue estos pasos: 1. Define una función Middleware: Crea una función que acepte tres parámetros: req (objeto de solicitud), res (objeto de respuesta) y next (función de middleware siguiente en la pila). Esta función puede realizar cualquier tarea intermedia que desees ejecutar, como la validación de datos, la autenticación de usuarios o el registro de solicitudes. Por ejemplo: 2 2. Usar el Middleware en tu aplicación Express: Puedes aplicar el middleware a nivel de aplicación o de ruta, dependiendo de dónde quieras que se ejecute.  a. Para aplicarlo a nivel de aplicación, aplica el middleware a todas las solicitudes que pasan por la aplicación usando app.use(). Por ejemplo: 2Accesibilidad function myMiddleware(zeq, res, next) { // Realiza alguna lógica intermedia console.log(‘Middleware personalizado funcionando’); // Llama a la siguiente función de middleware en la pila next(); }

b. En una ruta específica: Aplica el middleware solo a las solicitudes que coinciden con una ruta específica. Por ejemplo: 4 3. Opcional: Pasar parámetros al Middleware: Si necesitas configurar tu middleware con opciones específicas, puedes pasar parámetros al definirlo y usarlos dentro de la función middleware. 3Accesibilidad const express = require('express'); const app = express(); // Middleware personalizado a nivel de aplicación app.use(miMiddleware); 4Accesibilidad const express = require('express'); const app =express(); // Middleware personalizado en una ruta específica app.get('/ruta', miMiddleware, (req, res) => { // Manejar la solicitud });


4. Llamar a la función next(): Es importante llamar a la función next() dentro del middleware para pasar el control al siguiente middleware en la cadena de solicitud-respuesta. Si no llamas a next(), la solicitud quedará en espera y no se procesará más. Siguiendo estos pasos, puedes crear y utilizar middleware personalizado para realizar tareas específicas en tus aplicaciones Express. 5Accesibilidad function miMiddleware(opciones) { return function(reg, res, next) { // Acceder a las opciones console.log(‘Opcion’, opciones); // Realizar tareas específicas next(); }; } // Usar el middleware con parámetros app.use(miMiddleware({opción: ‘valor’}));

Organización de archivos y directorios para proyectos escalables Una estructura de proyecto clara y lógica es esencial para la escalabilidad y la colaboración en equipos de desarrollo. A continuación, se presenta una estructura recomendada para proyectos Express:
 mi-aplicación/
 |— app.js  // Punto de entrada de la aplicación
 |— package. json  // Metadatos y dependencias del proyecto
 |— config/   // Configuraciones de la aplicación, como DB, API keys, etc.
 |— routes/  // Definiciones de rutas y su lógica
 L index.js
 L usuarios.js
 |— controllers/  // Lógica de controladores para manejar las solicitudes
 L usuarioController.js
 |— nodels/  //Modelos de datos (si se usa ORM o alguna abstracción de DB)
 L usuario.js
 |— middlewares/ // Middlewares personalizados L auth.js
 |— views/
 |— public/
 L_  utils/  // Plantillas para renderizar vistas (si aplica) //Archivos estáticos como CSS, JS del lado del cliente, imágen // Utilidades y funciones de ayuda



 Características y ventajas de MongoDB
 Algunas de sus características y ventajas clave incluyen:

 ◄1 2 3 4 5 ►
 Esquema flexible
 No requiere un esquema fijo, permitiendo que los documentos en una misma colección tengan diferentes estructuras.

 Al integrar MongoDB en tus proyectos Node.js, obtienes una solución de almacenamiento de datos potente, flexible y escalable, perfectamente alineada con el ecosistema de JavaScript.

 Desarrollo ágil
 Su modelo de datos flexible facilita las iteraciones rápidas durante el desarrollo.

 Escalabilidad
 Diseñada para escalar fácilmente de forma horizontal, añadiendo más servidores para manejar grandes volúmenes de datos.

 Rendimiento
 Ofrece un alto rendimiento para operaciones de lectura y escritura y maneja eficientemente grandes volúmenes de datos.

 Comunidad y soporte
 Cuenta con una amplia comunidad de desarrolladores y una extensa documentación, lo que facilita el aprendizaje y la resolución de problemas.

 DocumentosColecciones
 En MongoDB, un documento es una unidad básica de almacenamiento, similar a un registro o fila en las bases de datos relacionales, pero mucho más flexible.

 Los documentos son objetos JSON (BSON en MongoDB) que pueden contener una variedad de tipos de datos y estructuras, incluidos arrays y documentos anidados.

 Esta estructura hace que sea natural trabajar con datos de forma jerárquica y relacionada, sin necesidad de tablas fijas.


 DocumentosColecciones
 Una colección en MongoDB es un conjunto de documentos. Puedes pensar en ellas como equivalentes a una tabla en una base de datos relacional, pero sin un esquema fijo.

 Las colecciones albergan documentos que pueden tener diferentes campos entre sí, lo que proporciona una gran flexibilidad para el desarrollo de aplicaciones.




 ¿Qué es el driver de MongoDB para Node.js?


 El driver de MongoDB para Node.js es una biblioteca que permite a las aplicaciones Node.js comunicarse con una base de datos MongoDB.

 Proporciona una API para realizar operaciones de base de datos como consultas, inserciones, actualizaciones y eliminaciones, de manera que los desarrolladores pueden trabajar con datos de MongoDB de forma nativa dentro de sus aplicaciones Node.js.

Al integrar MongoDB en tus proyectos Node.js, obtienes una solución de almacenamiento de datos potente, flexible y escalable, perfectamente alineada con el ecosistema de JavaScript. 6

 CRUD (Crear, Leer, Actualizar, Eliminar),

MongoDB como servicio del sistema Cuando MongoDB se instala y configura para ejecutarse como un servicio en el sistema, se asegura que el proceso de MongoDB se inicie automáticamente al arrancar el sistema operativo.  Esto ofrece varias ventajas clave para el desarrollo y la producción de aplicaciones: • Disponibilidad constante Al ejecutarse como un servicio, MongoDB está siempre disponible para aceptar conexiones de las aplicaciones. Esto es crucial para aplicaciones en producción que requieren acceso ininterrumpido a la base de datos para realizar operaciones como leer y escribir datos, independientemente del reinicio del sistema o de fallos temporales. • Gestión automatizada Un servicio de MongoDB gestionado por el sistema se beneficia de la gestión automatizada, incluyendo el inicio y el cierre ordenado del servicio. Esto puede incluir la recuperación automática en caso de fallos, lo que reduce el riesgo de corrupción de datos y asegura la integridad de la base de datos. • Seguridad y control Ejecutar MongoDB como un servicio permite a los administradores del sistema aplicar políticas de seguridad y control de acceso más fácilmente. Esto incluye la configuración de firewalls, la gestión de permisos de usuario y la integración con herramientas de monitoreo del sistema para supervisar el rendimiento y la seguridad de la base de datos. 8 • Integración con herramientas del sistema La ejecución de MongoDB como un servicio facilita su integración con otras herramientas y servicios del sistema, como los sistemas de respaldo automatizado y las soluciones de monitoreo de rendimiento. Esto es esencial para mantener la salud y el rendimiento óptimo de las aplicaciones que dependen de MongoDB.

Herramientas de MongoDB: MongoDB Compass y Shell Al adentrarse en el mundo de MongoDB, es esencial familiarizarse con las herramientas que facilitan la interacción, gestión y análisis de los datos almacenados en esta base de datos NoSQL.  Dos de las herramientas más poderosas y útiles en el ecosistema de MongoDB son MongoDB Compass y el MongoDB Shell (mongosh).

MongoDB Compass:  MongoDB Compass es la interfaz gráfica de usuario (GUI) oficial de MongoDB, diseñada para ofrecer una visión completa de tu base de datos sin necesidad de recurrir a la línea de comandos. Compass permite a los usuarios visualizar y manipular los datos de su base de datos, realizar consultas complejas con facilidad y entender la estructura de sus datos a un nivel más intuitivo. Características Clave de MongoDB Compass: o Visualización de esquemas: Analiza y comprende la estructura de tus colecciones para optimizar el esquema de la base de datos. o Construcción de consultas sin escribir código: Una interfaz de usuario intuitiva permite a los usuarios construir consultas complejas sin necesidad de recordar la sintaxis de consulta de MongoDB. o Monitoreo de rendimiento: Accede a estadísticas en tiempo real sobre el rendimiento de tu base de datos, incluyendo el uso de recursos y las estadísticas de ejecución de las consultas. o Gestión de datos: Inserta, modifica y elimina documentos directamente desde la interfaz, facilitando la gestión de datos sin escribir una sola línea de código. MongoDB Shell (mongosh):  (Para aquellos que prefieren la flexibilidad y el control de la línea de comandos, el MongoDB Shell (mongosh) ofrece una interfaz rica y potente para interactuar directamente con la base de datos. mongosh es una herramienta moderna, con características como autocompletado y sintaxis resaltada, que facilita la escritura y ejecución de consultas y comandos de MongoDB.


Beneficios de MongoDB Shell: o Interacción directa: Ejecuta operaciones CRUD, configura índices y administra usuarios y permisos directamente desde la línea de comandos. o Scripting avanzado: mongosh puede ejecutar scripts JavaScript, permitiendo la automatización de tareas y la ejecución de operaciones complejas en la base de datos. o Flexibilidad y control: Para desarrolladores avanzados, mongosh ofrece un nivel de control y flexibilidad que no se encuentra en las interfaces gráficas de usuario.

Creación de una base de datos y colecciones En MongoDB, la creación de una base de datos y colecciones es un proceso intuitivo que refleja la flexibilidad de su modelo de datos basado en documentos. • Crear una base de datos:  En MongoDB, una base de datos se crea automáticamente la primera vez que almacenas datos en ella. Esto significa que no necesitas crear explícitamente la base de datos antes de usarla; simplemente al insertar el primer documento en una colección, MongoDB crea tanto la base de datos como la colección si no existen previamente. 12 • Crear colecciones:  Aunque MongoDB crea colecciones automáticamente al insertar el primer documento, también puedes crearlas manualmente para definir opciones específicas como la validación de esquemas o la configuración de índices.



1. Conectar a MongoDB Primero, necesitas abrir tu terminal y conectar a MongoDB usando el MongoDB Shell (mongosh). Si tienes MongoDB instalado localmente y el servicio está corriendo, puedes simplemente escribir mongosh y presionar Enter para iniciar la shell. 2. Crear la base de datos Para crear y usar una nueva base de datos llamada tiendaLibros, ejecutarías el siguiente comando en mongosh: 1 Este comando cambia el contexto a la base de datos tiendaLibros. Si la base de datos no existe, MongoDB la creará tan pronto como insertes el primer documento. 1Accesibilidad use tiendaLibros


3. Crear una colección e insertar un documento Aunque MongoDB crea colecciones automáticamente al insertar el primer documento, puedes crear una colección explícitamente. Para insertar un documento en la colección libros, podrías usar el siguiente comando: 2 Este comando inserta un documento en la colección libros con información sobre el libro "Cien años de soledad". Si la colección libros no existe, MongoDB la creará automáticamente. 4. Verificación Para verificar que el libro ha sido añadido, puedes ejecutar el siguiente comando: 3 Este comando buscará y mostrará el documento que acabas de insertar. 2Accesibilidad db.libros. insertOne({ titulo: "Cien años de soledad", autor: "Gabriel García Márquez", año: 1967, idioma: "Español" }) 3Accesibilidad db.libros.find({ titulo: "Cien años de soledad" })


Inserción, lectura, actualización y eliminación de documentos (CRUD) Las operaciones CRUD son el núcleo de la interacción con la base de datos en MongoDB, permitiendo a los desarrolladores gestionar los datos de manera efectiva. • Inserción de documentos: Utiliza el método insertOne() o insertMany() para insertar documentos en una colección. Cada documento en MongoDB es un objeto JSON (BSON en la base de datos), lo que facilita trabajar con datos estructurados de forma flexible. • Lectura de documentos: Para leer documentos, puedes utilizar el método find(), que permite realizar consultas basadas en criterios específicos o recuperar todos los documentos de una colección si no se especifican criterios. • Actualización de documentos: MongoDB ofrece métodos como updateOne() y updateMany() para modificar documentos existentes. Estos métodos permiten no solo cambiar datos en documentos sino también añadir o eliminar campos. • Eliminación de documentos: Con los métodos deleteOne() y deleteMany(), puedes eliminar documentos de una colección. Es importante realizar estas operaciones con cuidado para evitar la pérdida accidental de datos importantes.

Consultas básicas en MongoDB Realizar consultas en MongoDB es una tarea flexible y potente, gracias a su sistema de consultas basado en documentos. Puedes especificar condiciones, proyecciones (seleccionar campos específicos), y utilizar operadores para realizar consultas complejas de manera sencilla. • Consultas por criterios: Puedes buscar documentos en una colección que coincidan con criterios específicos, como encontrar todos los documentos donde el valor de un campo es igual a un valor determinado. • Proyecciones: Limita los campos devueltos por una consulta para recuperar solo la información necesaria, lo que puede mejorar la eficiencia de la consulta. • Consultas con operadores: MongoDB ofrece una amplia gama de operadores de consulta (como $gt para "mayor que", $lt para "menor que", $and, $or, etc.) que permiten construir consultas complejas y precisas. 16


La integración de MongoDB con Node.js es un paso fundamental en el desarrollo de aplicaciones web modernas y eficientes. Al combinar la potencia de Node.js, un entorno de ejecución JavaScript del lado del servidor, con la flexibilidad de MongoDB, una base de datos NoSQL orientada a documentos, los desarrolladores pueden construir aplicaciones escalables y de alto rendimiento.  Este módulo sirve como puente entre el aprendizaje de las operaciones básicas de MongoDB y la aplicación de estos conceptos en el desarrollo de aplicaciones reales con Node.js, asegurando una comprensión integral del stack de desarrollo MERN (MongoDB, Express.js, React, Node.js).


Instalación del driver 1. Para comenzar, necesitas instalar el driver de MongoDB en tu proyecto Node.js usando npm (Node Package Manager): 4 2. Una vez instalado el driver, el siguiente paso es establecer una conexión entre tu aplicación Node.js y tu instancia de MongoDB.  Esto se realiza creando una instancia del cliente MongoDB en tu código y conectándote a la base de datos utilizando una cadena de conexión URI. 5 4Accesibilidad npm install mongodb 5Accesibilidad const { MongoClient } = require('mongodb'); // URL de conexión a MongoDB const url = ‘mongodb://localhost:27017; const client = new MongoClient(url); // Nombre de la base de datos a la que nos queremos conectar const dbName = 'miBaseDeDatos'; async function main() { // Usamos el método connect para conectarnos al servidor await client.connect(); console. Log('Conectado exitosamente al servidor de MongoDB') const db = client.cb(dbName);

Este código establece una conexión con una instancia local de MongoDB y accede a una base de datos específica. Es importante manejar la conexión de manera asincrónica y cerrarla una vez que las operaciones de base de datos hayan finalizado para evitar fugas de recursos. Realizar operaciones CRUD desde Node.js Con la conexión establecida, puedes comenzar a realizar operaciones CRUD en tu base de datos MongoDB desde tu aplicación Node.js. El driver de MongoDB para Node.js ofrece métodos para insertar, leer, actualizar y eliminar documentos en tus colecciones. Ejemplo de Operaciones CRUD: • Crear (Insertar) 7 6Accesibilidad // Operaciones de bases de datos aquí // Cerramos la conexión await client.close(); } main(). catch(console.error); 7Accesibilidad const collection = db.collection('documentos'); const insertResult = await collection. insertOne({ nombre: 'Docunento 1’ }); console. log(' Documento insertado: ', insertResult.insertedId);


• Leer (Consultar) 8 • Actualizar 9 • Eliminar 10 8Accesibilidad const findResult = await collection. find({}).toArray(); console.log( 'Documentos encontrados ‘ , findResult); 9Accesibilidad const updateResult = await collection.update0ne({ nombre: 'Documento 1’ }) console.log('Documentos actualizados: ', updateResult .modifiedCount); 10 Accesibilidad const deleteResult = await collection. delete0ne({ nombre: 'Documento actualizado’ }); console. log('Docunentos eliminados: ', deleteResult.deletedCount);

• Estructura de proyecto clara: Organiza tu código en distintos directorios según su funcionalidad (por ejemplo, models, routes, controllers, middlewares), lo que facilita la navegación y el mantenimiento del proyecto. 21 • Uso de middleware: Aprovecha el middleware de Express para manejar tareas comunes como el parsing de solicitudes, la gestión de sesiones y la autenticación. • Manejo de errores: Implementa un manejo de errores coherente y centralizado para capturar y responder adecuadamente a las excepciones y errores de la aplicación. Seguridad básica en el uso de bases de datos La seguridad es un aspecto crucial en el desarrollo de aplicaciones, especialmente cuando se trata de la gestión de datos sensibles: • Autenticación y autorización: Implementa sistemas de autenticación y autorización para controlar el acceso a los recursos de tu aplicación. Utiliza paquetes como Passport.js para simplificar este proceso en aplicaciones Express. • Validación y sanitización de datos: Asegúrate de validar y sanitizar las entradas del usuario para prevenir inyecciones de código y otros ataques. Librerías como express-validator pueden ayudar en esta tarea. • Uso de HTTPS: Asegura las comunicaciones entre el cliente y el servidor utilizando HTTPS, lo que es esencial para proteger la información sensible. Estrategias para la gestión de conexiones y rendimiento La gestión eficiente de las conexiones a la base de datos y la optimización del rendimiento son claves para el éxito de cualquier aplicación web: • Pooling de conexiones: Utiliza el pooling de conexiones proporcionado por el driver de MongoDB para Node.js para reducir la sobrecarga de establecer conexiones repetidas a la base de datos. • Indexación: Asegúrate de indexar adecuadamente los campos que se consultan con frecuencia en MongoDB para acelerar las búsquedas. • Paginación de resultados: Implementa la paginación en las consultas de la base de datos para limitar la cantidad de datos transferidos en una sola vez, mejorando así la velocidad de respuesta de la aplicación.

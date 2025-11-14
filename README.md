#  Movie Explorer — Proyecto Evaluable

Aplicación web que consume la API de **TMDB** para mostrar películas en formato **Grid/List**, permite **alternar vistas**, hacer **búsquedas**, y consultar **detalles completos** de cada película haciendo click en sus cards.

##  Descripción del Proyecto

Este proyecto forma parte de una tarea evaluable cuyo objetivo principal era trabajar con peticiones a APIs externas y manipulación dinámica del DOM.

La aplicación permite:

- Mostrar un listado de películas obtenidas de **TMDB**.
- Alternar entre las vistas **Grid** y **List**.
- Realizar búsquedas de películas usando un buscador conectado a la API.
- Ver detalles individuales de cada película al hacer clic en su card.
- Volver al listado sin perder la configuración de vista elegida.


## 🛠️ Tecnologías Utilizadas

- **HTML5**
- **CSS / SCSS**
- **JavaScript (ES6+)**
- **Fetch API**
- **TMDB API**
- **Vite** 



## 🔗 API Utilizada: TMDB

El proyecto consume diferentes endpoints de la API de TMDB:

- **Películas populares** → `/movie/popular`
- **Búsqueda de películas** → `/search/movie`
- **Detalles de película** → `/movie/{id}`

Las peticiones se realizaron usando `fetch`, procesando los datos para mostrarlos en el DOM con un formato totalmente personalizado.

---

##  Funcionalidades Principales

###  1. Vista Grid  
La visualización por defecto muestra las películas organizadas en una cuadrícula responsiva:

[Vista Grid](./images/Grid-View.png)

- Cards con imagen del poster.
- Título y breve descripción.
- Hover interactivo.
- Diseño uniforme gracias a reglas de SCSS.



###  2. Vista List  
Permite reorganizar todas las películas en formato lista:

[Vista List](./images/List-View.png)

- Imagen alineada a la izquierda.
- Información a la derecha.
- Estilo limpio y lectura más cómoda.
- Mantiene proporciones uniformes de imagen.



###  3. Buscador de Películas  
Incluye un input que:

- Realiza peticiones a TMDB a medida que se escribe.
- Actualiza los resultados dinámicamente.
- Funciona tanto en Grid como en List.



###  4. Vista Detallada de Película  
Al hacer clic en una card se muestra una pantalla completa con:

- Imagen ampliada.
- Título completo.
- Sinopsis detallada.
- Equipo técnico y actores de la película.

Incluye un botón para volver al listado.


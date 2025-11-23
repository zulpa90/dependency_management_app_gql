**dependency\_management\_app\_gql**

#### Tabla de contenido

* [Descripción general del proyecto](#descripción-general-del-proyecto)
* [Aplicaciones requeridas](#aplicaciones-requeridas)
* [Manual de despliegue](#manual-de-despliegue)

#### Descripción general del proyecto

* El proyecto se encuentra desarrollado con GraphQL y genera una imagen tanto del proyecto como de MongoDB en Docker para su normal funcionamiento.
* Adicionalmente, integra Axios para realizar consultas a API externa y expone una serie de funcionalidades para la administración de las entidades con las que cuenta el proyecto (cartoons, employee, people, user, posts y skill)

#### Aplicaciones requeridas

* Node.js y Node Package Manager (npm) para la gestión de dependencias del proyecto (https://docs.npmjs.com/downloading-and-installing-node-js-and-npm).
* Docker Desktop para la ejecución de la imagen del proyecto y de la base de datos MongoDB (https://www.docker.com/products/docker-desktop/).
* MongoDB Compass para realizar la conexión a la base de datos y hacer seguimiento de los cambios realizados en ella (https://www.mongodb.com/try/download/compass).
* Plugin de Altair GraphQL Client en el navegador para ejecutar las peticiones con las que cuenta el proyecto (Plugin de Google Chrome: https://chrome.google.com/webstore/detail/altair-graphql-client/flnheeellpciglgpaodhkhmapeljopja).

#### Manual de despliegue

* Abrir una terminal (cmd, PowerShell, etc.), ubicarse en el directorio dependency\_management\_app\_gql\\be\_grahpql y ejecutar el comando *npm install* para instalar las dependencias necesarias del proyecto.
* Abrir Docker Desktop.
* En la terminal, ubicarse en la raíz del proyecto (dependency\_management\_app\_gql) y ejecutar el comando *docker-compose up --build* para la construcción/ejecución de las imágenes de Docker del proyecto y de MongoDB.
* Una vez se ejecutan las imágenes del proyecto y de MongoDB en Docker Desktop, ejecutar el plugin de Altair GraphQL Client en el navegador (chrome-extension://flnheeellpciglgpaodhkhmapeljopja/altair-app/index.html).
* En la sección de Collections, importar la colección del archivo ubicado en dependency\_management\_app\_gql\\be\_grahpql\\src\\resources\\dependency\_management\_app\_gql.agc
* Abrir MongoDB Compass y realizar la conexión con los datos establecidos en el archivo .env de ubicado en la raíz del proyecto (dependency\_management\_app\_gql).

Ejecutar los request de la colección importada y validar los cambios en la base de datos.


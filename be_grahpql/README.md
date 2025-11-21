**dependency_management_app_gql**

#### Tabla de contenido

- [Descripción general del proyecto](#descripción-general-del-proyecto)
- [Manual de despliegue](#manual-de-despliegue)

#### Descripción general del proyecto

- El proyecto se encuentra desarrollado con GraphQL y genera una imagen tanto del proyecto como de MongoDB en Docker para su normal funcionamiento.
- Adicionalmente, integra Axios para realizar consultas a API externa y expone una serie de funcionalidades para la administración de las entidades con las que cuenta el proyecto (cartoons, employee, people, user, posts y skill)

#### Manual de despliegue
- Instalar las dependencias (_npm install_) en el directorio dependency_management_app_gql\be_grahpql
- Abrir Docker Desktop (instalar en caso de requerirse)
- Ubicarse en la raíz del proyecto (dependency_management_app_gql)
- Ejecutar el comando _docker-compose up --build_
- Instalar el plugin de Altair GraphQL Client en el navegador (Plugin de Google Chrome: https://chrome.google.com/webstore/detail/altair-graphql-client/flnheeellpciglgpaodhkhmapeljopja)
- Importar colección ubicada en dependency_management_app_gql\be_grahpql\src\resources\dependency_management_app_gql.agc
- Abrir MongoDB Compass (instalar en caso de requerirse) y realizar la conexión con los datos establecidos en el archivo .env de la raíz del proyecto (dependency_management_app_gql)
- Ejecutar los request de la colección importada y validar los cambios en la base de datos.
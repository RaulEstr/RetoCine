# RetoCine

Reto de la creación de una página web de un cine para las asignaturas DWEC, DAW, DIIW del curso 2026-2027 de Ciudad Jardin.
La web consiste en una página principal desde la cual poder iniciar sesión y ver (y filtrar) sesiones de películas. 
Como cliente, puedes comprar entradas de de las películas y ver tu historias de compras.
Como administrador, puedes gestionar cada sala, añadir y eliminar películas y gestionar usuarios (revisar su historial de compras, cancelar compras, mandar ofertas, etc).

# Enlaces

- URL de la página: https://raulestr.github.io/RetoCine/
- URL de la API: https://backend-despliegue-atum.onrender.com/api
- URL del código del backend de la API: https://github.com/RaulEstr/backend_despliegue
- Las imagenes de las peliculas se van a sacar de https://www.omdbapi.com/

# Instrucciones de despligue

- La API se despliega mediante la página render.com
- Crear en Render un webservice en base al repositorio https://github.com/RaulEstr/backend_despliegue
- Parámetros a configurar en Render:
  - Comando de build: pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate && python manage.py seed_data
  - Comando de inicio: gunicorn config.wsgi:application --bind 0.0.0.0:$PORT
  - Variables de entorno:
    - Para que la BBDD tenga persistencia, si no, utiliza sqlite
      - Key: DATABASE_URL
      - Value: enlace a una bbdd de PostgreSQL

# Estructura

- ./index.html
- ./paginas/cliente/..
- ./paginas/admin/..
- ./css/..
- ./js/..
- ./test/..

# Usuarios

- Admin -> admin:admin
- Cliente > Se podrá registrar
- Cliente VIP -> Un cliente se podrá convertir en VIP

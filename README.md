# Red Comunitaria de Talleres Digitales · Landing de un servicio público

Proyecto de la **Semana 2** de la Academia Iquiti: *Landing de un servicio público*.

Página de aterrizaje responsiva para un servicio local **ficticio**: una red comunitaria que ofrece talleres digitales gratuitos en sedes de Coyoacán y Mérida. La acción principal, el **pre-registro**, se puede completar de principio a fin usando solo el teclado.

**Sitio publicado (HTTPS):** https://iopsyc.github.io/iquiti-s02-servicio-publico/

## Secciones

- Enlace «Saltar al contenido».
- Cabecera con marca, navegación y botón de pre-registro.
- Portada con la acción principal y una acción secundaria («Consultar sedes y horarios»).
- Talleres (4 tarjetas), Cómo funciona (3 pasos), Sedes y horarios (tabla accesible) y Preguntas frecuentes (`<details>`).
- Llamada final al pre-registro y pie de página.
- Diálogo de pre-registro (`<dialog>`) con validación y confirmación.

## Tecnologías

HTML5 semántico, CSS3 (Flexbox, Grid, `clamp()`, consultas de medios) y JavaScript sin dependencias. Ilustraciones SVG propias.

## Instalación y uso local

No requiere instalación ni compilación.

```bash
git clone https://github.com/iopsyc/iquiti-s02-servicio-publico.git
cd iquiti-s02-servicio-publico
python3 -m http.server 8000
# visita http://localhost:8000
```

También puedes abrir `index.html` directamente en el navegador.

## Validación y pruebas realizadas

| Prueba | Cómo se hizo | Resultado |
|---|---|---|
| Validación de HTML | `html-validate` | Sin errores |
| Acción principal solo con teclado | `Tab` hasta «Pre-registro», `Enter` para abrir | El diálogo se abre y el foco pasa al campo «Nombre o apodo» |
| Foco atrapado en el diálogo | `Tab` repetido dentro del diálogo | El foco recorre cerrar → campos → enviar → cancelar y vuelve al inicio; nunca sale al fondo |
| Cerrar con Escape | `Escape` con el diálogo abierto | Se cierra y el foco regresa al botón que lo abrió |
| Retorno de foco | Cerrar con ×, «Cancelar» o «Cerrar» | El foco vuelve al botón de origen |
| Envío vacío | Enviar sin llenar | «Hay 4 campos por revisar», mensaje bajo cada campo, `aria-invalid` y foco en el primer campo con error |
| Nombre inválido | Escribir «J4z» | «Usa solo letras, espacios, puntos o guiones.» |
| Corrección en vivo | Corregir un campo marcado | El mensaje de error desaparece al corregirlo |
| Envío válido con teclado | Llenar con teclado (flechas en listas y opciones) y `Enter` | Muestra la confirmación con el resumen y mueve el foco a su título |
| Preguntas frecuentes | `Enter` o `Espacio` sobre cada pregunta | Se abren y cierran con teclado |
| Foco visible | Revisión de `:focus-visible` | Contorno de 3 px en enlaces, botones y campos |
| Tabla en móvil | 375 px de ancho | La tabla se desplaza horizontalmente dentro de su región, sin desbordar la página |
| Responsivo | 375 px, 768 px y 1280 px | Sin desbordamiento horizontal (`scrollWidth` igual al ancho de la ventana) |
| Contraste | Cálculo WCAG | Texto principal sobre blanco > 14:1; botón principal blanco sobre naranja > 4.5:1 |
| Consola | Carga y uso en Chrome | Sin errores |

### Casos límite revisados

- Nombre con acentos («José María») y apóstrofos: se aceptan.
- Nombre de un solo carácter: se rechaza con mensaje claro.
- Nombre con solo espacios: se trata como vacío.
- Pantalla angosta (320 px): cabecera, botones y diálogo se reacomodan.

## Privacidad

Es una demostración: el formulario **no envía ni guarda** ningún dato, y solo pide un nombre o apodo, taller, sede y horario. No se piden teléfonos, correos ni datos sensibles.

## Reflexión de aprendizaje

- **Decisiones:** usar el elemento `<dialog>` nativo porque ya ofrece modalidad, cierre con `Escape` y fondo inerte; reforcé el ciclo de `Tab` para que el foco no salga del diálogo.
- **Tradeoffs:** un diálogo hecho a mano daría más control visual, pero exigiría reimplementar la gestión del foco y del teclado, con más riesgo de errores.
- **Un reto:** comprobar que todo el flujo (abrir, llenar listas desplegables, elegir horario, enviar, cerrar) funcione sin mouse, incluidas las listas desplegables con flechas.
- **Siguiente mejora:** agregar un filtro de talleres por sede y nivel, y un modo de alto contraste elegido por la persona.

## Créditos

Diseño, código e ilustraciones propios. Servicio ficticio creado como proyecto de aprendizaje de la Academia Iquiti.
